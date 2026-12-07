# Handoff - Blood Pressure

Last update: 2026-12-07

## What it is

One `index.html` for Dad: he types upper / lower / pulse, the page saves date and time itself and shows a graph next to the weather for a place picked in settings (default Irondale, Ontario). Apple Weather look. Five languages.

- Live page: https://den-sv.github.io/Blood-Pressure/ (GitHub Pages, `main`, root)
- Demo with sample data, saves nothing: https://den-sv.github.io/Blood-Pressure/?demo
- Repo is public. No keys, no sync address, no readings in it. Keep it that way.

![desktop](desktop.jpg) ![mobile](mobile.jpg)

## How it works

| Part | Where |
| --- | --- |
| App (UI, graph, weather, languages, sync client) | `index.html`, no build, no libraries |
| Weather | Open-Meteo, no key. 92 days back + 8 ahead, cached in localStorage |
| Readings | localStorage `bp_readings`, each with a weather snapshot |
| Sync | `apps-script/Code.gs` web app, merges by reading id, newest edit wins, deletes are soft (`del: true`) |
| Languages | `I18N` table in `index.html`, rows = ru, en, fr, es, de. Russian text is the key. `T('...')` translates |

Sync settings live only in the browser (`bp_sync`). They get there from the setup link `#sync=<exec url>&key=<key>` or the gear menu (folded under "Drive sync setup"). Hidden chart lines: `bp_hid`. Weather place: `bp_loc` (name, admin, country, lat, lon, tz), set from the gear menu search (Open-Meteo geocoding, no key); empty = Irondale (`DEF_LOC`). Language: `bp_lang`, or `#lang=ru`.

## Den's own setup (private, not in the repo)

- Drive folder "Blood Pressure" (private): has `blood-pressure-data.json`, `blood-pressure.csv`, the Apps Script project "Blood Pressure Sync", and `LINKS - read me first.txt` with the setup link and key.
- The deployed script has Den's folder id in `FOLDER_ID`. The repo copy has it empty on purpose. If the script is ever re-pasted from the repo, put the folder id back, then Deploy - Manage deployments - edit - New version (same URL).
- The Drive folder also has copies of `index.html`, `Code.gs`, `README.md` from the first version. They are old snapshots; the repo is the source.

## Open items

1. **Sample readings are still in the real data** (9 readings, Dec 2-6, note "пример"). Remove before Dad starts: tap the x on each in the history list, on a device with the setup link.
2. Send Dad the setup link. Add `&lang=ru` at the end if his device is not in Russian.
3. Translations were written without a native check (fr, es, de).
4. Not tested on a real slow phone, only in the desktop preview at phone size.
5. Settings scroll lock (page behind must not move) is not checked on a real iPhone yet.

## Testing

Run a static server in the repo (`python3 -m http.server 8771`) and open `http://localhost:8771/?demo`. Add `#lang=de` to check the longest strings. After `git push` Pages updates in about a minute.

## History

- 2026-12-06: built; Drive sync deployed and tested; demo mode; top buttons moved into their own row; blur removed for slow devices; big date on top; six languages.
- 2026-12-06: chart got humidity and moon lines; the legend is now checkmarks that show/hide each line (saved in localStorage `bp_hid`).
- 2026-12-06: Drive chip removed from the top; sync status is a small line under Save. Settings: page behind is locked, sync address and key are folded under "Drive sync setup".
- 2026-12-07: weather location picker in the gear menu (any place in the world); Ukrainian removed; README got the story of why the app exists.
- 2026-12-07: hover/tap on the weather strip shows a popup with that hour's weather (time, icon, temp, air pressure, humidity, moon); over the BP lines it still shows the nearest reading.
- 2026-12-07: location search understands "Irondale Ontario" / "Irondale, Canada" (searches the name, filters by province/country, 100 results).
- 2026-12-07: "All readings" card moved right under the chart; its list scrolls inside after ~6 rows (max-height 340px).
- 2026-12-07: location results: all shown in a scroll list, places in the current country first ("irondale" alone now lists Ontario on top).
- 2026-12-07: demo (?demo) defaults to London, UK and keeps its own place/weather (bp_loc_demo, bp_wx_demo), so it never touches the real setup.
- 2026-12-07: chart always opens on 7 days (range no longer remembered).
- 2026-12-07: repo deleted and recreated with one commit (old history had the private Drive folder id). Pages re-enabled, same URL.
