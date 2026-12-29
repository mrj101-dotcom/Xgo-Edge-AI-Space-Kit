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

