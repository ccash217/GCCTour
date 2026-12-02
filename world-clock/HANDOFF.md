# Handoff — World Clock → Revival HQ tool

**For:** a local coding agent that has the Revival HQ codebase.
**From:** a cloud session that built the first version of this world clock (Nov–Dec 2026).
**Owner:** Chris (Straight Path). The tool is for Chris's own use.

---

## 1. What this is and where it stands

An **offline world clock for planning meetings across time zones**. The original request:

> An offline travel app with a world clock for meetings across time zones. I should see several time zones together and scroll to see when it's day, sunset and night. I should be able to save groups and add by city. There should be a button that copies the time as text, like:
> `10:00 AM Orlando / 16:00 Berlin / 22:00 Bangkok`

Chris's reference was a screenshot of an existing app ("Easy Timezones"). It shows city rows stacked vertically, each with a horizontal hour bar shaded by day/night. All rows scroll together under a fixed vertical "selected time" line, and each row has a time pill on the right, e.g. `02:29 | Wed 11 | +07`.

**Current version:** a standalone static web app (no build step, no dependencies) in `ccash217/GCCTour`, folder `world-clock/`.
- Live at: https://ccash217.github.io/GCCTour/world-clock/ (GitHub Pages, published from `main`)
- Dev branch: `claude/offline-travel-world-clock-1439oa`. `main` is identical as of commit `1914a3d`.
- Branded "Straight Path World Clock". Has a `noindex` tag, which Chris wants kept.

**The new direction (from Chris, latest message):**
1. **Make the time zones click-and-drag scrollable** (see §4.1).
2. Keep the parts he likes (§3). **Simplify the rest: less clutter, more simple and premium.**
3. **Make it a small extra tool inside the Revival HQ app**, styled after Revival HQ.
4. **Don't use Liquid Glass yet.** He mentioned it, then changed his mind. Style it after Revival HQ's existing design language, and leave the code ready for a Liquid Glass pass later (theme tokens, no hard-coded styling).

The cloud session could not see Revival HQ: it isn't on GitHub under `ccash217` and the sandbox had no access to it. **Before designing, read Revival HQ's design system yourself** (tokens, typography, components, nav, how other tools/pages are added) and follow it.

---

## 2. Files in `world-clock/` (reference version)

| File | Purpose |
|---|---|
| `index.html` | The whole app: CSS, markup and JS in one file (~700 lines) |
| `cities.js` | Offline city database, ~400 lines of `Name\|Country\|IANA zone\|lat\|lon` |
| `sw.js` | Service worker: cache-first offline shell. Bump `VERSION` on every change |
| `manifest.webmanifest`, `icon*.png`, `icon.svg` | PWA install metadata and icons |

There's also a short section in the repo `README.md`, and a "World Clock" link in the GCC hub nav (`/index.html`).

### How the logic works (port this; restyle everything else)

All of this runs on the device. There's no network or API.

- **Time zones** come from the browser's `Intl.DateTimeFormat` with an IANA `timeZone`. Helpers:
  - `parts(tz, t)` returns `{y,m,d,h,mi,s,wd}` for instant `t` in zone `tz` (cached formatters)
  - `offsetMin(tz, t)` returns the UTC offset in minutes (DST-correct)
  - `localToUTC(tz, y, m, d, h, mi)` converts wall-clock time to an instant (two-pass, handles DST; overflowing days are fine)
  - `tzAbbr(tz, t)` returns a short name: `GMT+7` becomes `+07`, and named zones stay as-is (`EST`, `CET`)
  - `safeTz()` maps new zone names to old ones (e.g. `Europe/Kyiv` → `Europe/Kiev`) for older engines
- **Sun / day-night:** `sunAlt(t, lat, lon)` is a solar-altitude formula (SunCalc-style). Each moment is classed as day (≥ −0.833°), civil twilight (≥ −6°) or night. `lightSegments(c, a, b)` samples every 10 minutes and bisects the transitions, so polar day and night work too. Cities without coordinates fall back to a rough 6:30–18:00 day.
- **Timeline geometry:** one horizontal scroller holds every row.
  - Range: home-city midnight of the day before the selected day, to midnight two days after (`t0`…`tEnd`, about 72 h), plus half a viewport of padding on each side.
  - Conversions: `x = vw/2 + (t − t0)/H × PX` and `scrollLeft = (sel − t0)/H × PX`, so the **centre of the viewport is the selected time `sel`**.
  - Hour cells are placed at each city's real local hour starts, so +5:30 / +5:45 zones are offset correctly. Each local day is one rounded "pill".
  - Row headers use `position: sticky; left: 0` inside the scroller so they don't move. Pills use `overflow: clip`, not `hidden`, so the sticky date label inside still works.
  - **Recentring:** on scroll end, if `sel` has moved to another home day, re-render around it (`onScrollEnd`). Otherwise snap to 15 minutes.
  - **Follow-now:** the line tracks the current time until the user touches the scroller (`followNow`).
- **Best meeting times row:** in 15-minute slots, green when every city is in work hours (default 9–17, Mon–Fri) and amber when every city is between 7:00 and 22:00.
- **Copy text:** `copyString()` lists cities in order. Format setting:
  - `mixed` (default, matches Chris's example): first city 12-hour, the rest 24-hour
  - `12` or `24` for all cities
  - It appends ` (Thu)` when a city's date differs from the first city's (can be turned off)
  - Share uses `navigator.share` when available, otherwise copies to the clipboard.
- **State:** stored in `localStorage` under key `spwc.v1`:
  ```
  { groups: [{ id, name, cities: [{ id, n, c, tz, lat, lon, label? }], home: cityId }],
    gi, settings: { copyFmt, clock, copyDay, workStart, workEnd, overlap } }
  ```
  Default: one group, "Main Group" (Orlando, Berlin, Bangkok); home = the city matching the device's zone, otherwise the first. Groups can be exported and imported as JSON.
- **Adding cities:** search the built-in list (accent-insensitive), any IANA zone, "My location" (GPS, then the nearest known city within about 0.6°), or a custom place (name + zone + optional lat/lon).

---

## 3. What Chris likes (keep these)

- The **cities** shown as stacked rows.
- The **pill on the right showing that city's current time**, with weekday/date and **the zone abbreviation**, e.g. `14:38 | Tue 10 | EST`.
- The **share/copy bar at the bottom**: a preview of the text plus Copy and Share buttons.
- The core idea: one shared time line across all cities, with day/twilight/night shading.

## 4. What to change

### 4.1 Click-and-drag scrolling (must have)

Touch-swipe and trackpad scrolling already work, because the scroller is a native `overflow-x: auto`. **Click-and-drag with a mouse does nothing**, and that's what Chris wants.
- Add pointer drag-to-scroll: on `pointerdown` with a mouse, capture the pointer; on `pointermove`, set `scrollLeft -= dx`; on release, add momentum/inertia.
- Show `cursor: grab` / `grabbing`, and stop text selection while dragging.
- **Don't treat a drag as a tap.** The current tap-to-select-hour `click` handler must ignore clicks that end a drag (e.g. any movement over 5 px).
- Make sure the drag still triggers the existing scroll-end logic (`followNow = false`, snap to 15 min, recentre).
- Keep native touch scrolling on phones; don't re-implement touch.
- Optional: drag the timeline from anywhere on a row, including over the sticky header. Mouse-wheel vertical-to-horizontal scrolling would be a nice extra.

### 4.2 Simplify and make it premium

Chris finds it **cluttered**. Here's what the cloud agent would trim. These are suggestions: check them against Revival HQ's style and show Chris before committing.

- **Header and toolbar:** today there's a logo, title, share icon, menu, group pill, a date pill with arrows and a calendar, a reset button and an Edit+ button. Fold these into the host app's normal page header, with one compact date control and a single "+" button. Group switching can be a segmented control or a quiet menu.
- **Legend row:** remove it. The colours should explain themselves, or use a one-time hint.
- **"Best meeting times" row:** keep the feature, but make it a thin, unlabeled band, or a toggle.
- **Inside each pill:** today there's a full date label ("Wednesday, November 11, 2026"), hour numbers, a work-hours line and a now-marker. Keep the hour numbers. Shorten the date to a small label only at midnight boundaries (e.g. "Thu 12"). Make the work-hours line subtle or optional.
- **Row header:** city name and time pill (keep). Make the hour-difference badge (+6) and the sunrise/sunset line (☀ 06:44 ↓ 17:35 · Country) smaller, or show them only on tap or expand.
- **Edit mode:** today there are five buttons per row (▲ ▼ home ✎ ✕). Replace them with swipe actions, or a sheet that opens when you tap a city, plus drag-handle reordering.
- **Overall:** fewer borders and labels, more spacing, one accent colour, calm motion, and tabular numbers for times.

### 4.3 Make it a Revival HQ tool

- Port it into Revival HQ's stack and component system as a **small extra tool or page**, using its navigation, header, sheets/modals, buttons and theme tokens. Don't ship the standalone page's chrome, such as its own logo, hamburger menu or PWA manifest.
- Keep the **logic modules framework-agnostic**: time-zone helpers, sun maths, segment building, copy string and the city DB. That makes them easy to test and reuse.
- **Offline must keep working** inside Revival HQ. Check how Revival HQ caches and handles offline; if it has a service worker or native wrapper, add the city DB and tool assets to it. No network calls.
- **Storage:** use Revival HQ's normal per-user storage if it has one. Otherwise keep `localStorage`, ideally namespaced. Provide a one-time import of the old `spwc.v1` data or the exported JSON, so Chris can bring his groups over.
- **Theming:** drive every colour through tokens, including the day, twilight, night, selection line, now marker, work-hours and overlap colours. Then a later **Liquid Glass** pass only needs to change tokens and surfaces.

## 5. Acceptance checklist

- [ ] Several cities stacked; they all scroll together, by touch swipe **and mouse click-and-drag**; tapping an hour (without dragging) jumps to it.
- [ ] Day / twilight / night shading is correct, including +5:30 zones, DST changes and high latitudes.
- [ ] Each row shows the time pill: `HH:MM | Wkd D | ABBR`.
- [ ] Save, switch, rename, duplicate and delete groups; add a city by search, by location or as a custom place; reorder, set home, rename and remove.
- [ ] The bottom bar shows the copy text; Copy writes exactly e.g. `10:00 AM Orlando / 16:00 Berlin / 22:00 Bangkok`; Share opens the native share sheet.
- [ ] Works in airplane mode after the first load.
- [ ] Visually consistent with Revival HQ; noticeably less cluttered than the reference version; colours are tokenised for a future Liquid Glass theme.
- [ ] Hidden from search engines if it's served on the web.

**Testing tips:** run the reference version with `cd world-clock && python3 -m http.server`. Playwright with `devices['iPhone 13']` and `timezoneId` set is a good harness. Use `context.setOffline(true)` and reload to test offline, and `page.mouse.down/move/up` on the scroller to test drag.

## 6. Open questions for Chris

1. Should the tool be reachable on its own, from a home-screen icon or link with offline use, or only inside Revival HQ?
2. Should the standalone GitHub Pages version (and the GCC hub's "World Clock" link) stay up once the Revival HQ version ships?
3. Earlier idea: serve it at a subdomain like `clock.straightpathglobal.org`. Is that still wanted, or does Revival HQ replace it?
