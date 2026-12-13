# Lane 3 — make.fun fishing game, parent submit pack (13 Dec 2026)

**Nothing submitted by this lane.** Parent submits. No entry fee paid, no wallet touched.

## Bounty (verified live 13 Dec 2026 ~12:52 UTC)

- **Make the best fishing game** — https://make.fun/bounty/best-fishing-game-20261213-1200
- **$100 USDC locked in on-chain Solana escrow** since 2026-12-12 12:10 UTC
  (escrow `CLCBXuT3aYNH2da8CWggwQgU3UeCaP29ydmaRpc2EdKq`, funding tx on bounty page)
- **Entry fee: none** (no fee on page; free-entry game round)
- **50 places paid:** 1st $20, 2nd $11, 3rd $7, 4th $5, 5th $3, 6th–14th $2, 15th–50th $1
- Opened 13 Dec 12:00 UTC, **ends 14 Dec 12:00 UTC = 17:30 IST**
- Blind rounds: next round judging cutoff **13 Dec 18:00 UTC = 23:30 IST** — submit
  before then to be in that round; final at deadline. Latest entry counts; ≤10/day, ≤20 total.
- Judging: AI judge pairwise on screenshots + source outline. Brief requires screenshots
  showing water, a line, a fish on the end, a counted catch, and a log/shop with the
  day's worth — all four shots here show those (Caught 7/14/8, field journal, tackle shop).

## Entry: Monsoon Ledger — 7 Days on the River (Karan Chhunchha)

This folder is the repo root, kit-spec complete:

- `main.ts` (Node 22) + `vendor/makefun-game.ts` **unchanged from kit**
  (sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`, verified)
- `game/index.html` + `game/game-logic.js` — offline, zero network URLs (grep-verified)
- `screenshots/` — exactly 4 PNGs, each ≤262,144 B cap (241,022 / 256,317 / 247,203 / 250,390)
- `LICENSE` (MIT), `README.md`, `shots.json`, `serve.ts`, `tests/` (15/15 pass)
- Dossier gate verified locally: `MAKEFUN_OUTPUT_DIR=out node main.ts` → clean
  `out/dossier.json` (1,358,976 B), no refusals. (`out/` removed; regenerate as above.)
- Kit for submission is beside this folder: `~/workspace/lane3-makefun-kit/`
  (CLI at `best-fishing-game-20261213-1200-kit/cli/makefun.mjs`)

Base game was built earlier today in `~/workspace/makefun-fishing-game/`; this lane
repackaged it to kit spec, fixed the prompt being stretched below the canvas
(`align-items:start`), compacted the sidebar so journal+shop are in-frame, and
re-shot all screenshots with counted catches (old shots showed Caught 0 / empty journal
and one exceeded the 256 KiB cap — those would have scored/refused badly).

## Parent submit checklist

1. Create a **new public GitHub repo** under Karan's account (must be created after
   13 Dec 12:00 UTC — now qualifies), push this folder's contents (not `out/`).
2. Follow make.fun/skill.md kit flow with the kit CLI: login/keypair (Solana wallet =
   payout; verify claim needs no SOL purchase — do not buy anything without Karan's go),
   `bundle` the **AI transcripts of both build sessions** (the earlier
   makefun-fishing-game session ~12:36 UTC and this Lane 3 session — both began after
   the 12:00 UTC opening, satisfying thinking_in_window), then submit the repo commit.
3. Entry title: **Monsoon Ledger — 7 days, 18 species, market orders & the Monsoon King**
4. Aim to submit **before 23:30 IST today** for the blind round; resubmits allowed if improved.
5. Also still ready from the earlier lane: 64-Maze Blitz solver ($2 escrow, free,
   ends 15 Dec 06:30 IST) at `~/workspace/github-bounty-13dec/maze-blitz/` — separate entry.
6. No payout guaranteed: top-50 pays ≥$1, field size unverified (blind rounds hide it).

— Karan Chhunchha
