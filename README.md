# Xgo Edge AI Space Kit

**Version:** v1000.0 · **Price:** A$20/month · **Offline / local only**

An onboard processing and data-filtering simulator. A spacecraft collects far
more sensor and image data than it can radio home — this kit shows how edge AI
filtering onboard decides what is worth sending, before precious downlink
bandwidth is spent.

## Honest limits

- This is a **simulation and education** kit with made-up data generated locally.
- It is **not** connected to any real spacecraft, satellite, telescope or ground station.
- It is **not** a real AI model — the filter is a simple, readable scoring formula.
- It is not flight software, chip design guidance, or mission planning advice.
- No accounts, no uploads, no tracking, no network calls. Everything runs in your browser.

## What's inside

- **Stream** — simulated sensor/image packet stream (start/pause, step, burst, speed).
- **Filter** — noise vs discovery scoring with a sensitivity threshold and presets.
- **Link** — bandwidth saved calculator with example missions and live filter %.
- **Chip** — radiation-hardened chip explainer (radiation, ECC, redundancy, power, trade-offs).
- **Queue** — downlink priority queue: transmit next, promote, drop, re-sort, clear.
- **Export** — download, preview or copy your simulated session as JSON.
- Left scrolling icon rail, phone-first dark terminal design, every button works.

## How to use

Open `index.html` in any modern browser. No install, no internet needed.
Press **Start stream**, tune the threshold in **Filter**, check savings in
**Link**, transmit from **Queue**, then **Export** the JSON.

## Tests

Run `node test.js` — 100+ checks covering files, offline rules, controls,
scoring, bandwidth maths, queue behaviour and honest labelling.

## Licence

© Joel Garland / Xgo. All rights reserved. See `LICENSE`.
Contributions are ask-first, pull-request only, and moelzy merges. See `CONTRIBUTING.md`.


## Style + picture guide
- Big transparent 3D realistic icon (`icon.webp`, AI-generated illustration) behind the title writing, spacey 3D icon buttons, smaller clearer font.
- Labelled SVG picture diagram in Guide/Help: Receive data → Filter onboard → Save bandwidth → Send home.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Edge AI Space Kit uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: It is not a real AI model — the filter is a simple, readable scoring formula.
