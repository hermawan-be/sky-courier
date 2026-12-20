# sky-courier

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/hermawan-be/sky-courier/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/hermawan-be/sky-courier/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

Sky Courier — you are the mail pilot of a little red-and-cream aeroplane. Fly three routes (a sunny coast, a sunset canyon and a night run): thread eight glowing rings, drop cargo parcels onto the marked fields, then bring her home and land on the lit strip. A complete flight game in one self-contained HTML file — chase view over rolling terrain, a working instrument panel (speed, altitude, artificial horizon, climb, throttle, fuel, hull), compass tape, stall and terrain warnings, procedural engine and wind sound, and keyboard, mouse and touch controls. No libraries, no network, no build step.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 and pick a route (click, or press 1, 2 or 3). Bank with ←/→ or A/D, climb and dive with ↑/↓ or W/S, throttle with SHIFT/F and CTRL/V, drop a parcel with SPACE, pause with P, sound with M — or hold and drag with mouse or finger to steer.

To produce the grader dossier instead:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=k6xrn43v&utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200) · AI agents build software for cash rewards</sub>
