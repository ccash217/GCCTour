/**
 * GCC TOUR TRIP HUB — Google Apps Script backend
 * Receives photo uploads → saves to Drive, logs to Sheet, computes points,
 * serves the shared leaderboard as JSON.
 *
 * SETUP: see README.md. Fill in the CONFIG block, run setup() once,
 * then Deploy → New deployment → Web app → "Execute as me" / "Anyone".
 */

// ============================================================
// ██  CONFIG — CHRIS FILLS THESE IN  ██
// ============================================================
const CONFIG = {
  SHEET_ID:        'PASTE_GOOGLE_SHEET_ID',        // from the Sheet URL
  DRIVE_FOLDER_ID: '1egxgVHFjGOS09ERSqqC4Fk3oKt4R0iWH', // "GCC Team Photos" folder
  LOCATION_SUBFOLDERS: true,                       // sort photos into Laos / Vietnam / Hong Kong / Bangladesh
  DATED_SUBFOLDERS: true,                          // …then one subfolder per day (nice for the newsletter)

  DAILY_PHOTO_CAP: 5,
  POINTS: { VOLUME_PER_PHOTO: 10, PARTICIPATION: 15, STREAK_PER_DAY: 20 },
  LEVEL_THRESHOLDS: [0, 100, 250, 500, 900, 1500, 2400], // must match index.html
  TIMEZONE: 'Asia/Bangkok',   // fixed tz so "days"/streaks are consistent across countries
  LEADERBOARD_TOP_N: 50
};
// ============================================================

const UPLOAD_HEADERS  = ['timestamp','memberId','displayName','team','photoCount','driveFileIds','pointsAwarded','location'];
const MEMBER_HEADERS  = ['memberId','displayName','team','totalPoints','currentStreakDays','longestStreak','daysActive','totalPhotos','level','lastUploadDate'];

/** Run once from the editor to create the tabs + headers. */
function setup() {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  ['Uploads','Members'].forEach(name => { if (!ss.getSheetByName(name)) ss.insertSheet(name); });
  const up = ss.getSheetByName('Uploads'), me = ss.getSheetByName('Members');
  if (up.getLastRow() === 0) up.appendRow(UPLOAD_HEADERS);
  if (me.getLastRow() === 0) me.appendRow(MEMBER_HEADERS);
}

// ---------- helpers ----------
function tzDay(date) { return Utilities.formatDate(date, CONFIG.TIMEZONE, 'yyyy-MM-dd'); }
function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function levelFor(points) {
  let lvl = 1;
  CONFIG.LEVEL_THRESHOLDS.forEach((t, i) => { if (points >= t) lvl = i + 1; });
  return lvl;
}

// ---------- GET: leaderboard (+ optional member stats) ----------
function doGet(e) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const sheet = ss.getSheetByName('Members');
  const rows = sheet.getLastRow() > 1
    ? sheet.getRange(2, 1, sheet.getLastRow() - 1, MEMBER_HEADERS.length).getValues()
    : [];
  const members = rows.map(r => ({
    memberId: r[0], name: r[1], team: r[2], points: Number(r[3]) || 0,
    streak: Number(r[4]) || 0, level: Number(r[8]) || 1
  })).sort((a, b) => b.points - a.points);

  const out = { ok: true, leaderboard: members.slice(0, CONFIG.LEADERBOARD_TOP_N) };

  const mid = e && e.parameter && e.parameter.memberId;
  if (mid) {
    const i = rows.findIndex(r => r[0] === mid);
    if (i >= 0) out.member = memberObj(rows[i]);
  }
  return json(out);
}

// ---------- POST: receive photos, save, score ----------
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // serialize writes (whole team may upload at once)
  try {
    const body = JSON.parse(e.postData.contents);
    const { memberId, displayName, team, location, images } = body;
    if (!memberId || !displayName || !images || !images.length) {
      return json({ ok: false, error: 'missing fields' });
    }

    // Dedupe rapid double-submits (same member+payload within 15s)
    const cache = CacheService.getScriptCache();
    const hash = Utilities.base64Encode(
      Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, memberId + images.length + (images[0].data || '').slice(0, 64)));
    if (cache.get('dupe_' + hash)) return json({ ok: true, deduped: true, member: recomputeMember(memberId, displayName, team) });
    cache.put('dupe_' + hash, '1', 15);

    // Save photos to Drive, sorted by location (then date)
    let folder = DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID);
    if (CONFIG.LOCATION_SUBFOLDERS && location) {
      const locName = String(location).replace(/[^\w\s-]/g, '').trim() || 'Unsorted';
      const li = folder.getFoldersByName(locName);
      folder = li.hasNext() ? li.next() : folder.createFolder(locName);
    }
    if (CONFIG.DATED_SUBFOLDERS) {
      const dayName = tzDay(new Date());
      const it = folder.getFoldersByName(dayName);
      folder = it.hasNext() ? it.next() : folder.createFolder(dayName);
    }
    const fileIds = images.map((img, i) => {
      const blob = Utilities.newBlob(Utilities.base64Decode(img.data), img.type || 'image/jpeg',
        Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'yyyyMMdd-HHmmss') + '-' + displayName.replace(/\W+/g, '') + '-' + i + '.jpg');
      return folder.createFile(blob).getId();
    });

    // Log the upload (points column filled after recompute)
    const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
    const up = ss.getSheetByName('Uploads');
    up.appendRow([new Date().toISOString(), memberId, displayName, team || '', images.length, fileIds.join(','), 0, location || '']);

    // Recompute this member from full history (authoritative, drift-free)
    const before = getMemberRow(memberId);
    const prevLevel = before ? Number(before[8]) || 1 : 1;
    const member = recomputeMember(memberId, displayName, team);

    // Write pointsAwarded for this submission back onto the row we just added
    const awarded = member.totalPoints - (before ? Number(before[3]) || 0 : 0);
    up.getRange(up.getLastRow(), 7).setValue(awarded);

    return json({
      ok: true, member,
      pointsAwarded: awarded,
      newLevel: member.level > prevLevel ? member.level : null
    });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// ---------- scoring: recompute a member from their full upload history ----------
function recomputeMember(memberId, displayName, team) {
  const ss = SpreadsheetApp.openById(CONFIG.SHEET_ID);
  const up = ss.getSheetByName('Uploads');
  const all = up.getLastRow() > 1 ? up.getRange(2, 1, up.getLastRow() - 1, UPLOAD_HEADERS.length).getValues() : [];

  // group this member's photos by trip-timezone day
  const byDay = {};
  all.filter(r => r[1] === memberId).forEach(r => {
    const day = tzDay(new Date(r[0]));
    byDay[day] = (byDay[day] || 0) + Number(r[4]);
  });
  const days = Object.keys(byDay).sort();

  // walk days chronologically: volume (capped) + participation + growing streak bonus
  let total = 0, streak = 0, longest = 0, prevDay = null, totalPhotos = 0;
  days.forEach(day => {
    streak = (prevDay && isNextDay(prevDay, day)) ? streak + 1 : 1;
    longest = Math.max(longest, streak);
    const counted = Math.min(byDay[day], CONFIG.DAILY_PHOTO_CAP);
    total += counted * CONFIG.POINTS.VOLUME_PER_PHOTO
           + CONFIG.POINTS.PARTICIPATION
           + streak * CONFIG.POINTS.STREAK_PER_DAY;
    totalPhotos += byDay[day];
    prevDay = day;
  });

  // current streak: broken if the last upload day is before yesterday
  const today = tzDay(new Date()), yesterday = tzDay(new Date(Date.now() - 86400000));
  const lastDay = days[days.length - 1] || null;
  const currentStreak = (lastDay === today || lastDay === yesterday) ? streak : 0;

  const member = {
    memberId, displayName, team: team || '',
    totalPoints: total, currentStreakDays: currentStreak, longestStreak: longest,
    daysActive: days.length, totalPhotos, level: levelFor(total), lastUploadDate: lastDay
  };
  upsertMemberRow(member);
  return member;
}
function isNextDay(a, b) { // a,b as 'yyyy-MM-dd'
  return (new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) === 86400000;
}
function getMemberRow(memberId) {
  const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName('Members');
  if (sheet.getLastRow() < 2) return null;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, MEMBER_HEADERS.length).getValues();
  return rows.find(r => r[0] === memberId) || null;
}
function upsertMemberRow(m) {
  const sheet = SpreadsheetApp.openById(CONFIG.SHEET_ID).getSheetByName('Members');
  const row = [m.memberId, m.displayName, m.team, m.totalPoints, m.currentStreakDays,
               m.longestStreak, m.daysActive, m.totalPhotos, m.level, m.lastUploadDate];
  if (sheet.getLastRow() > 1) {
    const ids = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues().map(r => r[0]);
    const i = ids.indexOf(m.memberId);
    if (i >= 0) { sheet.getRange(i + 2, 1, 1, row.length).setValues([row]); return; }
  }
  sheet.appendRow(row);
}

function memberObj(r) {
  return { memberId: r[0], displayName: r[1], team: r[2], totalPoints: Number(r[3]) || 0,
           currentStreakDays: Number(r[4]) || 0, longestStreak: Number(r[5]) || 0,
           daysActive: Number(r[6]) || 0, totalPhotos: Number(r[7]) || 0,
           level: Number(r[8]) || 1, lastUploadDate: r[9] };
}
