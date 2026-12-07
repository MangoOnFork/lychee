# Lychee

Lychee is a Chromium browser for Windows and Mac, built on Electron, with animated themes, an ad blocker and privacy tools.

Download it from https://browserlychee.com/.

## What it has

- Nine animated themes, such as snow, falling leaves, petals, fireflies, stars, bats and a blizzard video, plus a seasonal mode that changes theme each season.
- Lychee Search, a restyled DuckDuckGo with a Google-style image sidebar.
- YouTube changes: your theme's colours, Ambient Light around the player, muted and skipped video ads, and a sharper default video quality.
- Ad and tracker blocking, encrypted DNS, HTTPS-only mode, and private and Tor tabs. Tor tabs need Tor installed.
- A panic key, window disguises, a portable version for Windows, and automatic updates on Windows.
- Several windows at once. Drag a tab off the tab strip to give it its own window, or onto another window's tabs to move it.
- Site permission requests in a small card under the address bar.

## Run from source

```
npm install
node node_modules/electron/install.js   # only if npm skipped Electron's download
npm start
```

`npm run selftest` runs the built-in checks. Close any open Lychee window first.

## Releasing

```
npm version patch
git push --follow-tags
```

GitHub Actions builds the Windows installer, the Windows portable zip and a universal Mac app, then publishes them to Releases. Windows copies update themselves from there. The Mac app is unsigned, so it can only tell you that a new version is out. The website in `site/` deploys to GitHub Pages on every push to `main`.

The builds are unsigned. On first launch, Windows needs "More info" and then "Run anyway", and macOS needs "Open Anyway" in Privacy & Security.

## Credits

- Chromium, through Electron.
- Lychee Search results come from DuckDuckGo.
- Ad blocking uses the Ghostery adblocker engine with EasyList and EasyPrivacy.
- Fonts are Google Sans Flex and Google Sans Code, under the SIL Open Font License.
- Tor comes from the Tor Project.
