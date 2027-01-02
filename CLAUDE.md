# LynxApps Portfolio Site

Static GitHub Pages site (no build step) for LynxApps — privacy-first iOS apps. Plain HTML/CSS/JS, no framework, no bundler.

**Live site:** https://khsalman.github.io

## Structure

- `index.html` — homepage: live apps in themed groups inside `#apps`, unreleased apps in `#coming`, all apps in the footer directory
- `assets/css/home.css` — homepage-only styles, loaded after `lynx.css`
- `assets/home/` — homepage images: `lynx.webp` (cut out of the logo), `lynx-mark.webp`, one `icon-<slug>.webp` (192px) per app, and screen crops
- `<app-slug>/index.html` — each app's landing page
- `<app-slug>/privacy/index.html`, `<app-slug>/terms/index.html`, `<app-slug>/support/index.html` — required sub-pages per app
- `<app-slug>/appstore-qr.svg` — self-hosted QR code SVG once an app is live (see QR codes below)
- `assets/css/lynx.css` — single shared stylesheet for every page
- `assets/js/lynx.js` — shared JS: mobile nav toggle + scroll-reveal (`.reveal` → `.in`). The `.js` class that gates reveal hiding is set by an inline script in each page's `<head>` so it applies before first paint; keep it there, not in `lynx.js`.
- `svg/` — shared logo/lockup/favicon assets

Every app page is self-contained HTML with this layout: `site-header` (nav with `← All apps` / `← <App>`, sub-page links, `nav-cta`) → `hero` → feature/pricing sections → `cta` (download/notify section) → `site-footer`.

**Internal links must end with a trailing slash** (`/vow/privacy/`, `/vow/#features`), never `/vow/privacy`. GitHub Pages 301-redirects the no-slash form, and Google Search Console then reports those URLs as "Page with redirect" instead of indexing them. Links to files (`/svg/x.svg`, `/assets/css/lynx.css`) take no slash. The same applies to absolute site URLs in `<link rel="canonical">`, `og:url` and JSON-LD: use the page's own full path with a trailing slash (`https://khsalman.github.io/vow/`, `https://khsalman.github.io/vow/privacy/`, `https://khsalman.github.io/pillvault/guides/<guide>/`, and `https://khsalman.github.io/` for the homepage or publisher). Never point a sub-page's canonical at the app's landing page.

**Every page has a self-referencing canonical** (`<link rel="canonical" href="https://khsalman.github.io/<path>/">`, placed just before the favicon `<link>`) that matches that page's `<loc>` in `sitemap.xml`.

The skip link targets `#main`: use `<main id="main">` when the page has one. Landing pages without `<main>` put `id="main"` on the first `<section>` after the header, so keep the hero as that first section.

## App inventory

| Slug | Name | Status | App Store URL |
|---|---|---|---|
| `duplicate-photo-finder` | Duplicate Video Photo Cleaner (Photo Cleaner on the Home Screen; Duplicate Photo &amp; Video Finder up to 13.0) | ✅ Live | https://apps.apple.com/us/app/duplicate-photo-finder/id6774906761 |
| `receipt-digitizer` | Receipt Digitizer | ✅ Live | https://apps.apple.com/us/app/receipt-digitizer/id6771928139 |
| `vow` | Vow | ✅ Live | https://apps.apple.com/us/app/vow-commitment-tracker/id6777075479 |
| `inspectkit` | InspectKit: Inspection Reports | ✅ Live | https://apps.apple.com/us/app/inspectkit-inspection-reports/id6782454914 |
| `reefdose` | ReefDose | ✅ Live | https://apps.apple.com/us/app/reefdose-dosing-calculator/id6782320223 |
| `honestfast` | HonestFast (HonestFast: Ramadan Fasting on the App Store from 7.0) | ✅ Live | https://apps.apple.com/app/id6786001645 |
| `homelogbook` | Home Logbook | ✅ Live | https://apps.apple.com/us/app/home-logbook/id6786788852 |
| `renewaldesk` | RenewalDesk | ✅ Live | https://apps.apple.com/pk/app/renewaldesk/id6787748262 |
| `closingdesk` | ClosingDesk (ClosingDesk Commission Tracker on the App Store) | ✅ Live | https://apps.apple.com/us/app/closingdesk-commission-tracker/id6787710712 |
| `zakatbook` | Zakat Book | ✅ Live | https://apps.apple.com/us/app/zakat-book/id6789597763 |
| `pillvault` | PillVault | ✅ Live | https://apps.apple.com/us/app/pillvault/id6773266360 |
| `microhabit-physics` | MicroHabit Physics | ✅ Live | https://apps.apple.com/us/app/microhabit-physics/id6779247649 |
| `subguard` | SubGuard | ⏳ In App Review | — |
| `orvia` | Orvia | 🔧 Under Development | — |
| `propertynest` | PropertyNest | ✅ Live | https://apps.apple.com/us/app/propertynest-home-organizer/id6794704452 |
| `halalcheck` | HalalCheck | 🔧 Under Development | — |
| `furivio` | Furivio | 🔧 Under Development | — |
| `uprep` | UpRep | ✅ Live | https://apps.apple.com/app/id6812702313 |
| `chattale` | ChatTale (ChatTale: Chat Wrapped & Stats on the App Store from 3.0) | ✅ Live | https://apps.apple.com/app/id6813243920 |
| `zakatbook-android` | Zakat Book for Android | 🔧 Under Development | — |
| `inspectkit-android` | InspectKit for Android | 🔧 Under Development | — |
| `reefdose-android` | ReefDose for Android | 🔧 Under Development | — |
| `pillvault-android` | PillVault for Android | 🔧 Under Development | — |
| `receipt-digitizer-android` | Receipt Digitizer for Android | 🔧 Under Development | — |
| `honestfast-android` | HonestFast for Android | 🔧 Under Development | — |
| `closingdesk-android` | ClosingDesk for Android | 🔧 Under Development | — |
| `propertynest-android` | PropertyNest for Android | 🔧 Under Development | — |
| `renewaldesk-android` | RenewalDesk for Android | 🔧 Under Development | — |

**Homepage order:** live apps sit in four groups by use (`#home-apps`, `#health`, `#work`, `#everyday`). Unreleased apps go only in `#coming`: In App Review first, then Under Development, then Android versions.

**Homepage counts:** when an app goes live or is added, update the hero h1 ("Fifteen apps, one job each"), the icon strip (`.dock`, ordered from blue to orange to match the logo; its CSS has 15 columns), and the `#coming` intro ("Four new apps, and nine of ours on their way to Android"). Live app count is now 15. Note: `zakatbook-android`, `inspectkit-android`, `reefdose-android` and `pillvault-android` are Android apps (separate directories, no iOS App Store URL, uses Google Play Billing + UMP consent). `pillvault-android` reuses the `pill` theme colours under its own `pillvault-android` key. `receipt-digitizer-android` uses its own `receipt-android` key (brand green `#0F5B4C`).

**InspectKit icons:** `inspectkit/icon.webp` is the current iOS icon (11.0). `inspectkit/IK-Icon.png` is the old icon, still used by the Android app and its pages, so don't replace or delete it.

## Per-app theming

Each app gets a `data-theme="<key>"` attribute on `<html>`, which maps to CSS vars in `lynx.css`:

```css
[data-theme="photo"]       { --g1:#16338f; --g2:#2f6bff; --accent:#1f55e0; --accent-soft:#edf1fb; --accent-border:#c5d3f8; }
[data-theme="pill"]        { --g1:#0ea5e9; --g2:#14b8a6; --accent:#0d9488; --accent-soft:#ecfeff; --accent-border:#cffafe; }
[data-theme="receipt"]     { --g1:#1B36B4; --g2:#0A66F0; --accent:#2447D9; --accent-soft:#EEF2FF; --accent-border:#C9D4FF; }
[data-theme="vow"]         { --g1:#7c3aed; --g2:#db2777; --accent:#7c3aed; --accent-soft:#faf5ff; --accent-border:#e9d5ff; }
[data-theme="mhp"]         { --g1:#0ea5e9; --g2:#06b6d4; --accent:#0284c7; --accent-soft:#cffafe; --accent-border:#a5f3fc; }
[data-theme="inspectkit"]  { --g1:#1B4FBF; --g2:#00C4FF; --accent:#1B4FBF; --accent-soft:#E3F2FD; --accent-border:#90CAF9; }
[data-theme="orvia"]       { --g1:#5856D6; --g2:#A855F7; --accent:#5856D6; --accent-soft:#F1F0FE; --accent-border:#D9D6FB; }
[data-theme="subguard"]    { --g1:#10b981; --g2:#0d9488; --accent:#059669; --accent-soft:#ecfdf5; --accent-border:#a7f3d0; }
[data-theme="reefdose"]    { --g1:#0891b2; --g2:#06b6d4; --accent:#0284c7; --accent-soft:#cffafe; --accent-border:#a5f3fc; }
[data-theme="honestfast"]  { --g1:#0F1833; --g2:#2B3F7C; --accent:#2B3F7C; --accent-soft:#EEF1FA; --accent-border:#C9D2EC; }
[data-theme="homelogbook"] { --g1:#2E75B6; --g2:#1e9de0; --accent:#2E75B6; --accent-soft:#eff6ff; --accent-border:#bfdbfe; }
[data-theme="closingdesk"] { --g1:#1B2345; --g2:#2d4a7a; --accent:#f2b841; --accent-soft:#fffbeb; --accent-border:#fde68a; }
[data-theme="renewaldesk"] { --g1:#4F46E5; --g2:#5956F2; --accent:#5956F2; --accent-soft:#EEF2FF; --accent-border:#C7D2FE; }
[data-theme="zakatbook"]   { --g1:#1B6B3A; --g2:#2E8B57; --accent:#1B6B3A; --accent-soft:#f0fdf4; --accent-border:#bbf7d0; }
[data-theme="propertynest"] { --g1:#15233F; --g2:#1C6B50; --accent:#1C6B50; --accent-soft:#EDF5F1; --accent-border:#C3DDD1; }
[data-theme="halalcheck"]   { --g1:#14532d; --g2:#16a34a; --accent:#15803d; --accent-soft:#f0fdf4; --accent-border:#bbf7d0; }
[data-theme="uprep"]        { --g1:#0c2a44; --g2:#2dd4bf; --accent:#0f766e; --accent-soft:#f0fdfa; --accent-border:#99f6e4; }
[data-theme="chattale"]     { --g1:#2F4BFF; --g2:#2F4BFF; --accent:#2F4BFF; --accent-soft:#EEF0FF; --accent-border:#C5CDFF; }
[data-theme="furivio"]      { --g1:#e11d48; --g2:#f59e0b; --accent:#e11d48; --accent-soft:#fff1f2; --accent-border:#fecdd3; --accent-text:#9f1239; }
[data-theme="pillvault-android"] { --g1:#0ea5e9; --g2:#14b8a6; --accent:#0d9488; --accent-soft:#ecfeff; --accent-border:#cffafe; }
[data-theme="receipt-android"] { --g1:#0F5B4C; --g2:#1f8a74; --accent:#0F5B4C; --accent-soft:#ecf6f3; --accent-border:#b9ddd3; }
[data-theme="honestfast-android"] { --g1:#f97316; --g2:#d4a017; --accent:#ea7317; --accent-soft:#fff7ed; --accent-border:#fed7aa; }
[data-theme="closingdesk-android"] { --g1:#1B2345; --g2:#2d4a7a; --accent:#f2b841; --accent-soft:#fffbeb; --accent-border:#fde68a; --accent-text:#8a5a00; }
[data-theme="propertynest-android"] { --g1:#7B4F2E; --g2:#C4824A; --accent:#9A5F38; --accent-soft:#FDF5EF; --accent-border:#F0D5BE; --accent-text:#7B4F2E; }
[data-theme="renewaldesk-android"] { --g1:#4F46E5; --g2:#5956F2; --accent:#5956F2; --accent-soft:#EEF2FF; --accent-border:#C7D2FE; }
[data-theme="inspectkit-android"] { --g1:#1B4FBF; --g2:#0891b2; --accent:#1B4FBF; --accent-soft:#E3F2FD; --accent-border:#90CAF9; }
[data-theme="reefdose-android"] { --g1:#0e7490; --g2:#1e3a5f; --accent:#0e7490; --accent-soft:#ecfeff; --accent-border:#a5f3fc; }
[data-theme="zakatbook-android"] { --g1:#1B6B3A; --g2:#2E8B57; --accent:#1B6B3A; --accent-soft:#f0fdf4; --accent-border:#bbf7d0; }
```

Homepage tiles set `data-theme="<key>"` on the tile itself, so they read the same variables and there is nothing to keep in sync. The six large tiles take a ground colour from the app's icon instead (`.t-*` classes in `home.css`).

Homepage privacy copy must match the apps' privacy pages: some apps sync to iCloud, use anonymous analytics or show ads on free versions, so do not claim "100% on-device" or "no tracking" for all apps.

## PropertyNest landing page

`propertynest/index.html` uses the look of the app's App Store screenshots: tracing-paper yellow, navy ink drawings (inline SVG) and Besley headlines, self-hosted in `propertynest/fonts/`. The screens in `propertynest/screens/` are cut from `AppStoreScreenshots/raw/` in the PropertyNest repo, so replace them from there when the app changes. `propertynest/icon.webp` is the current iOS icon. `PN-NewIcon.png` and `screenshot/` are the older artwork that the Android page still uses: do not delete them.

## Photo Cleaner (`duplicate-photo-finder/`)

The slug stays `duplicate-photo-finder`: the app and its App Store listing link to it. The landing page uses the look of the App Store screenshots: night blue, amber, Gabarito headlines (self-hosted in `fonts/`) and a kept print with its copies stacked behind. `screens/` and `prints/` are cut from `AppStoreScreenshots/raw/` and `AppStoreScreenshots/source/prints/` in the MediaDuplicate repo. Never write a price for this app: they are set in the App Store. The free limits (50 photo groups, 10 video groups) and the Pro-only cleanup tools come from Remote Config, so update the pages if those values change.

## RenewalDesk (`renewaldesk/`)

All RenewalDesk pages load `renewaldesk/rd.css` after `lynx.css` (`<body class="rd">`). The look follows the 7.0 App Store screenshots: indigo ground, ink cards, and gold for money. `screens/` holds real 7.0 captures with sample data, so replace them when the app changes. `icon.webp` is the iOS icon from 7.0. `app-icon.jpg` and `assets/home/icon-renewaldesk-android.webp` are the older icon that the Android pages and homepage row still use: do not delete them.

The pages describe version 7.0 (3 free policies, 1 free commission statement, free sync and forecast) and say what differs in 6.0 (10 free policies, Pro sync and forecast). Keep the 6.0 notes while people may still use it. Limits are in `AppConstants.FreeTier` in the RenewalDesk repo. Records stay on the device or in the user's iCloud, but the app sends anonymous Firebase Analytics events, so never claim "no data collection", and do not call iCloud sync end-to-end encrypted.

## ClosingDesk (`closingdesk/`)

The landing page uses the look of the 7.0 App Store pictures: navy, gold and cream, with the app's cards lifted off the phone. `screens/` are cut from `AppStore/7.0-iPhone/` and `AppStore/7.0-iPad/` in the ClosingDesk repo, and `icon.webp` is drawn from its `AppIcon.icon`. `app-icon.jpg` and `assets/home/icon-closingdesk-android.webp` are the older icon that the Android pages still use: do not delete them.

The calculator on the landing page follows the app's order: gross commission, broker's share limited by what is left of the cap, then fees. Keep it in step with `DealMoney` and `BrokerCap` in the app.

Prices appear only in the landing page's `#pricing` section. They are the live US App Store prices, checked on January 1, 2027. The app repo's `Products.storekit` and `CLAUDE.md` hold different test prices, so check the App Store page, not the repo. The privacy page follows `docs/privacy-policy-7.0.md` in the app repo.

## UpRep (`uprep/`)

All UpRep pages load `uprep/up.css` after `lynx.css` (`<body class="up">`). The look follows the 4.0 App Store screenshots: teal morning sky, night hills, orange for the alarm. `art/` holds the 3D characters and clock, and `screens/` holds captures, both from `docs/app-store-screenshots/` in the UpRep repo. `icon.webp` is the 4.0 icon.

Use the region-free App Store link (`apps.apple.com/app/id6812702313`), which opens each visitor's own store. Don't write prices. The pages describe 4.0: 3 free completed wake-ups for new users, push-ups and squats still free for people who used an earlier version, no ads. The privacy policy and terms keep a note about ads in 3.0 and earlier: leave it while people may still use that version. The app sends Firebase Analytics events and crash reports, so never claim "no data collection".

## ChatTale (`chattale/`)

All ChatTale pages load `chattale/ct.css` after `lynx.css` (`<body class="ct">`). The look follows the 3.0 App Store screenshots: flat poster colours, no gradients or shadows, compressed black headlines (Anton) and speech bubbles with one tight corner. "You" is always persimmon and the other person cobalt. `screens/` comes from `AppStore/source/screens/` and `icon.webp` from the app icon in the ChatTale repo, so replace them from there when the app changes. In `talked-more.webp` the two small bubbles are painted out, because the page draws larger ones over the phone.

The pages describe 3.0: one free story with everything open, 3 questions per chat, no ads. They also say what differs in 2.0 (ads, locked cards). Keep those notes, above all in the privacy policy, while people may still use 2.0. Limits are in `FreeTier` in the ChatTale repo. Don't write prices.

Messages are saved on the device (left out of backups), so never say that only results are saved. The app sends Firebase Analytics events and crash reports, so never claim "no data collection". Use the region-free App Store link (`apps.apple.com/app/id6813243920`).

## HonestFast (`honestfast/`)

All HonestFast pages load `honestfast/hf.css` after `lynx.css` (`<body class="hf">`). The look follows the 7.0 app: a fast fills a moon, night blues, moonlight yellow and New York serif headlines (the system font on Apple devices, Georgia elsewhere). No orange. `screens/` and `icon.webp` are cut from `AppStore Screenshots/Source/raw/` and the app icon in the HonestFast repo, so replace them from there when the app changes. Don't use its `lock.png`: it shows a fast's name, which 7.0 hides on the Lock Screen. `HF-Icon.png` and `assets/home/icon-honestfast-android.webp` are the older icon that the Android pages and homepage row still use: do not delete them.

The Qada planner on the landing page follows `QadaPlan.swift` and `FastingDays.isForbidden` in the app: no Ramadan, 1 Shawwal or 10 to 13 Dhul Hijjah. Keep them in step.

The pages describe 7.0. Limits are in `PlanAccess.swift`. Never suggest that an Islamic fast needs Premium, and never show or hint at the missed fasts of adults or older children. Any dua on the site must be one from the app, copied with its reference. Keep the notes about ads in 6.0 in the privacy policy and terms while people may still use it. The app sends Firebase events that include the type of fast, so never claim "no data collection". Don't write prices.

## Adding a new app

1. Pick a theme key, add its `[data-theme="..."]` block to `lynx.css`. Android apps get their own key, never an iOS app's key, so a change to one app's colours cannot restyle the other.
2. Create `<slug>/index.html`, `<slug>/privacy/index.html`, `<slug>/terms/index.html`, `<slug>/support/index.html` following an existing app as the template (copy structure, not content).
3. Add the app to `index.html`: a `.small-app` tile with `data-theme="<key>"` in the right group if live, or a row in `#coming` if not. Add `assets/home/icon-<slug>.webp`, an entry in the footer `.directory` (app, support, privacy, terms), and update the counts above.
4. Add the app to the inventory table above.
5. Add a `<url>` entry to `sitemap.xml` for each new page, with a trailing slash: `https://khsalman.github.io/<slug>/`, `.../<slug>/privacy/`, `.../<slug>/terms/`, `.../<slug>/support/`, plus any guides. Give each page a matching canonical tag (see the trailing-slash rule above).
6. Status on the homepage and hero CTA on the app page must reflect real state — see Launch status below.

## Launch status — keep in sync everywhere

Each app is in one of three states, and it must read consistently across **every** page that mentions it (homepage tile or row, app landing page hero/CTA/pricing buttons, and any "Coming soon" / "Notify me" copy in sub-pages):

| State | Homepage | Typical copy |
|---|---|---|
| Live | Tile in a group, with an App Store link | "Download on App Store", links to the real App Store URL, App Store QR code in the CTA |
| In App Review | `#coming` row, `<em class="review">In App Review</em>` | "⏳ Status: In App Review — launching soon", "Notify me at launch" mailto CTA |
| In preparation | `#coming` row, `<em>Under Development</em>` | "Under development" / no firm date |

When an app goes live, sweep **all** of its pages (index, privacy, terms, support) for stale references — nav CTA buttons, "Coming soon"/"Notify me"/"in App Review" copy, support-page install instructions — not just the homepage and hero section. Grep for `coming soon`, `in app review`, `notify me`, `under development` (case-insensitive) across the app's directory before considering the update done.

Also update the app inventory table above and move the app from `#coming` to a live group on the homepage.

## QR codes

When an app goes live, generate a self-hosted SVG QR code for its App Store URL — don't use an external QR API (no third-party request, crisper rendering, matches the site's offline/privacy-first ethos):

```bash
python3 -m venv /tmp/qrvenv && /tmp/qrvenv/bin/pip install segno --quiet
/tmp/qrvenv/bin/python - <<'PY'
import segno
qr = segno.make("<app-store-url>", error='h')
qr.save("<slug>/appstore-qr.svg", kind="svg", dark="#1f2937", light=None, border=2, scale=10)
PY
rm -rf /tmp/qrvenv
```

Embed it using the existing `.qr` component (white card, image + caption) inside the `.cta` section. Always place the QR **before** the button row, wrapped in a centering div:

```html
<div style="display:flex;justify-content:center;margin:8px 0 28px;">
    <div class="qr">
        <img src="/<slug>/appstore-qr.svg" alt="Scan to download <App> on the App Store">
        <span>Scan with your iPhone camera</span>
    </div>
</div>
<div class="hero-cta">
    <a href="<app-store-url>" class="btn btn-white">Download on App Store</a>
</div>
```

## Git workflow

- Direct pushes to `main` are blocked by the auto-mode permission classifier (no PR review bypass). Commit normally, then push — if push is denied, the commit still succeeds; retry the push or ask the user how they want to land it.
- Co-author commits with `Co-Authored-By: Claude <model> <noreply@anthropic.com>`.
