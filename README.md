# GCC Tour Trip Hub — Setup & Migration Guide

One link for the whole team: photo drop with a points/streaks/stickers game, live leaderboard, Drive, WiFi, chat, emergency contacts, and local phrases.

**Two files matter:** `index.html` (the site) and `Code.gs` (the Google backend).

---

## Part 1 — Backend setup (~15 min, one time)

1. **Drive photos folder: already set.** Uploads go to the "GCC Team Photos" folder (ID is pre-filled in `Code.gs`), sorted into subfolders by the location the uploader picks (Laos / Vietnam / Hong Kong / Bangladesh), then by date. Keep sharing *Restricted* or *Anyone with the link* — never "public on the web".
2. **Create the Sheet.** Make a blank Google Sheet (e.g. "GCC Tour Scoreboard"). Copy its ID from the URL: `docs.google.com/spreadsheets/d/`**`THIS_PART`**`/edit`.
3. **Create the script.** Go to [script.new](https://script.new), delete the sample code, paste in all of `Code.gs`.
4. **Fill in the CONFIG block** at the top: just `SHEET_ID` from step 2 (the Drive folder ID is already in).
5. **Run `setup` once.** Select `setup` in the function dropdown → Run → approve the permissions. This creates the `Uploads` and `Members` tabs.
6. **Deploy.** Deploy → New deployment → type **Web app** → Execute as: **Me** → Who has access: **Anyone** → Deploy. Copy the URL ending in **`/exec`**.

## Part 2 — Frontend setup (~5 min)

1. Open `index.html` in a text editor. Everything you edit is in the **CONFIG block at the top** — you never touch the rest.
2. Paste the `/exec` URL into `APPS_SCRIPT_URL`.
3. Already filled in: Teaching Notes link, WhatsApp invite, ministry link, socials, team-lead contacts. Still to add: **WiFi** (single current-hotel entry — update `CONFIG.WIFI` each time you check in) and `SITE_DOMAIN` once hosted.
4. **Deploy the whole folder** (it includes `assets/` — logo + League Spartan font — and `stickers/` — the 7 level stickers). To use your own sticker art later, just replace the PNGs in `stickers/` keeping the same filenames.

## Part 3 — Hosting now (free)

Easiest: [Netlify Drop](https://app.netlify.com/drop) — drag the `GCC Trip Hub` folder in, get a URL in seconds. (GitHub Pages or Cloudflare Pages work identically.) Then set `SITE_DOMAIN` in CONFIG to that URL (used for the share/QR card) and re-upload. Share the link only in the team chat.

**Preview mode:** before the backend is connected, the site still works — points count locally on each phone and the leaderboard shows demo data, so you can trial the game immediately.

## Part 4 — Migrating to greatharvestmovement.com later

Zero code changes, by design (no absolute URLs anywhere):

1. Point hosting at `greatharvestmovement.com` or add a subdomain like `trip.greatharvestmovement.com`.
2. Upload the same folder.
3. Update `SITE_DOMAIN` in CONFIG (share/QR display only).
4. The Apps Script backend URL stays the same — no backend migration. (It's a `script.google.com` URL called invisibly by the site; a branded proxy is possible later but unnecessary.)

---

## Straight Path World Clock (offline) — `world-clock/`

A general Straight Path tool for planning calls across time zones (also linked from the hub's nav). Live at **https://ccash217.github.io/GCCTour/world-clock/** (GitHub Pages, published from `main`). Hidden from search engines (`noindex`).

- **Groups:** save sets of cities (starts with "Main Group": Orlando, Berlin, Bangkok); tap the group name to switch, create, rename, duplicate or delete.
- **Add by city:** 400+ built-in cities (search works offline), any IANA time zone, "My location" (GPS), or a custom place with its own name.
- **Timeline:** scroll sideways — every row moves together. Colours show day / twilight / night, calculated from each city's real sunrise and sunset; the green line marks work hours. The "Best meeting times" row shows when everyone is working (green) or awake (amber).
- **Copy button:** copies the time under the pink line, e.g. `10:00 AM Orlando / 16:00 Berlin / 22:00 Bangkok`. The format (12h / 24h / mixed) is in Settings (☰).
- **Offline:** once opened, it's saved on the phone (service worker). Add it to the home screen to use it like an app. Groups are stored on each phone; use Settings → Export/Import to move them between phones.
- To add cities to the built-in list, add a line to `world-clock/cities.js`. After editing any world-clock file, bump `VERSION` in `world-clock/sw.js` so phones pick up the update.

## How the game works

- **Points per day:** up to 5 photos × 10 pts (volume, capped) + 15 participation bonus (first upload of the day) + streak bonus of 20 × current streak days. Consistency wins: 3 photos/day for 6 days ≈ **690 pts**; a one-day 40-photo dump = **85 pts**.
- **Days/streaks** count in one fixed timezone (`Asia/Bangkok`) so they stay fair as the team crosses countries.
- **7 levels:** Shutterbug 0 → Field Reporter 100 → Storyteller 250 → Camp Chronicler 500 → Harvest Herald 900 → Master Documentarian 1500 → Legendary Lens 2400. Each unlocks a saveable sticker.
- The **server is the referee** — caps and streaks are enforced in `Code.gs`; the phone UI is just a live preview. All tunables live in both CONFIG blocks (keep them matching).
- Photos land in "GCC Team Photos" sorted by location, then date — ready-sorted for the supporter newsletter.

## Discretion checklist

- `noindex,nofollow` is set — search engines are told to stay away.
- Keep Drive folders and the site link **unlisted / link-only**; share only inside the team chat.
- The share-with-your-church card only carries the already-public ministry link and socials.

## Troubleshooting

- **Uploads fail:** re-check the `/exec` URL, and that the deployment says "Anyone" + "Execute as me". After editing `Code.gs`, use Deploy → **Manage deployments → Edit → New version** (a plain save doesn't update the live URL).
- **Leaderboard empty:** run `setup()` once; check the Sheet tabs exist.
- **Streaks look off:** confirm `TIMEZONE` matches in both CONFIG blocks.
