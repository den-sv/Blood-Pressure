# Blood Pressure

## How it started

My dad asked me for something simple. He measures his blood pressure every day and wanted one place to write it down and see how it goes. No accounts, no ads, no app with forty buttons. Just: type three numbers, done.

So I made him a page. He types the upper, lower and pulse numbers and taps Save. The page writes the date and time by itself. Then it draws his numbers on a graph.

And then one more idea came. Dad always says he feels the weather - when the air pressure drops, his head feels it. So next to his readings the page shows the weather for where he lives: air pressure, temperature, wind, humidity, sun and even the moon. Now he can look at the graph and see for himself if his numbers move with the weather.

It looks like the Apple Weather app, big and calm, so it is easy to read without glasses. It works on his phone and on the computer, and his readings are copied to his own Google Drive so nothing is lost if a phone breaks.

It started as a page for one person. Now anyone can use it - pick your own town in the settings and it works for you too.

Live: https://den-sv.github.io/Blood-Pressure/
Try it with sample data (saves nothing): https://den-sv.github.io/Blood-Pressure/?demo

![desktop](docs/desktop.jpg) ![mobile](docs/mobile.jpg)

## What is inside

- [docs/HANDOFF.md](docs/HANDOFF.md) - where the work stands, read first when picking it up.
- `index.html` - the whole app, no build. Weather from Open-Meteo (free, no key). Moon phase computed in the page.
- Readings are saved on the device (localStorage) and synced to a Google Drive folder through a small Apps Script.
- No health data is in this repo. The sync URL and key live only in the browser.

## Whose data is it

Everyone who uses this page keeps their own data. Readings stay in the browser of the device. Sync is off until you set up your own Apps Script in your own Google account, and then the files go to your own Drive. This repo holds no sync address, no key and no readings.

## Weather location

The weather starts in Irondale, Ontario. To change it open the gear menu, type any city or town in the world under "Weather location", tap Search and pick the right one from the list. The choice is saved on the device.

## Drive sync setup (once)

1. Open https://script.google.com - New project - paste `apps-script/Code.gs`. Optional: put your Drive folder id in `FOLDER_ID`; if left empty the script makes a "Blood Pressure" folder.
2. Pick `setup` in the toolbar - Run - allow access. The log shows `KEY: ...`.
3. Deploy - New deployment - type Web app - Execute as: Me - Who has access: Anyone - Deploy. Copy the `/exec` URL.
4. On each device open this link once (it saves the settings and hides them from the address bar):
   `https://den-sv.github.io/Blood-Pressure/#sync=<EXEC_URL>&key=<KEY>`
   Or paste them in the gear menu, under "Drive sync setup".

The Drive folder gets `blood-pressure-data.json` (the sync file) and `blood-pressure.csv` (open in Sheets).

## Languages

Russian, English, French, Spanish, German. The page follows the device language (falls back to English). Change it in the gear menu, or add `#lang=ru` (or `&lang=ru` after the sync part) to the link.

## Gear menu

Language, weather location, CSV download for the doctor, JSON backup and restore. The sync address and key are folded under "Drive sync setup" so they are not changed by accident.

## Chart

Blood pressure lines on top (upper, lower, pulse), weather strip below (air pressure, temperature, humidity, moon). The checkmarks above the chart show or hide each line; the choice is remembered on the device. Sync runs on every Save; a small line under the Save button shows if it reached Drive.
