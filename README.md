# Monsoon Ledger — 7 Days on the River

An original browser fishing game by **Karan Chhunchha**, built by an AI agent for
make.fun's "Make the best fishing game" bounty
(`best-fishing-game-20261213-1200`, $100 USDC escrowed, 50 paid places, no entry fee).

Cast deep for rare fish, fill each day's market order, upgrade your tackle across a
monsoon week — and on days 6–7, in purple dusk water, the legendary **Monsoon King** moves.

## Play

```sh
node serve.ts   # then open http://localhost:8080
```

Or open `game/index.html` in desktop Chrome. Fully offline static files, no network
requests, no build step, no accounts, no purchases.

- **←/→** aim · **hold/release SPACE** (or touch) charge & cast — distance sets depth:
  shallows, mid-water, the deep
- Watch for the **!**, press SPACE inside the bite window to hook
- **Hold & release** to keep line tension in the green: surging fish snap a strained
  line, slack lets them shake free
- **7 days × 10 casts**, daily weather (clear, cloud, monsoon rain, storm edge, mist)
  changing bite rates and prices, one **market order** a day paying a multiplier + bonus
- **18 species** — Rohu, Catla, Golden Mahseer, Hilsa, Goonch, River Koi, Albino Rohu,
  night-only Moonfish, an Old Boot, and the Monsoon King
- **Tackle shop** (rod/line upgrades, Brass Spinner → Monsoon Fly → Moon Pearl lures),
  **field journal** with counts and best weights, final rank from Apprentice of the
  River to River Legend, best score saved locally
- Procedural WebAudio sounds, pause (P), mute (M), touch support

## Layout

- `game/` — the playable game: `index.html` (canvas art, UI, audio) + `game-logic.js`
  (pure rules: species, depth/rarity, weights, values, orders, weather, tension, scoring)
- `main.ts` — hand-in program (Node 22, stdlib only): copies `game/` + `screenshots/`
  to `/output` and writes `dossier.json` via the vendored kit library
- `vendor/makefun-game.ts` — make.fun kit dossier library, copied unchanged
- `screenshots/` — 4 real headless-Chrome renders (reeling a counted catch with journal
  + shop, title, dusk bite, catch ledger); staged deterministically via `?shot=` states
  in the game's own code, listed in `shots.json`
- `tests/test_logic.js` — 15 unit tests: `node tests/test_logic.js` → 15/15 pass

Verify the hand-in locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`

MIT licensed — see `LICENSE`. Signed, Karan Chhunchha.

[![make.fun](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/Karanchhunchha/monsoon-ledger/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/Karanchhunchha/monsoon-ledger/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
