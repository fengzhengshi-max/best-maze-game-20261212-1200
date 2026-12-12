# best-maze-game-20261212-1200
[![make.fun · best-maze-game-20261212-1200](https://make.fun/badge/best-maze-game-20261212-1200.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![rank](https://make.fun/badge/best-maze-game-20261212-1200/fengzhengshi-max/best-maze-game-20261212-1200/rank.svg)](https://make.fun/bounty/best-maze-game-20261212-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)
[![reward](https://make.fun/badge/best-maze-game-20261212-1200/fengzhengshi-max/best-maze-game-20261212-1200/reward.svg)](https://make.fun/bounty/best-maze-game-20261212-1200?utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200)

# Lantern Labyrinth

A moonlit maze adventure in a single HTML file. You are the firefly keeper:
carry your lantern through a hedge maze at night, gather the **5 moon shards**
scattered in the dark, and slip through the glowing EXIT gate before your
lantern oil runs out. Shadow wisps patrol the paths hunting your light — a
touch spills your oil. Clear all **3 ever-deeper mazes** to escape.

![Title screen](screenshots/1-title.jpg)
![Exploring the maze](screenshots/2-play.jpg)

## Features

- **Procedural mazes** (recursive backtracker with escape loops), seeded —
  add `?seed=N` to the address to share the exact same maze.
- **Fog-of-war minimap** that fills in as you explore, with shard markers,
  a pulsing EXIT marker, and an explored-percentage readout.
- **Lantern light** with a warm glow pool and darkness beyond; the light
  shrinks as your oil drains. Oil flasks refill it, time stars shave 10s.
- **Shadow wisps** that pathfind toward you when close and wander when far.
- **Full HUD**: level, timer, step counter, score, shard icons, oil gauge.
- **Three difficulties**, pause / restart / mute, synthesized WebAudio sound
  (no audio files), best-time and best-score saved locally.
- Title, pause, level-complete, game-over, and victory screens with a
  star rating. Canvas-drawn art throughout — no external assets, no network.

## How to play

| Input | Action |
| --- | --- |
| WASD / Arrow keys | Walk |
| Mouse click on a path | Pathfind there automatically |
| P or Esc | Pause |
| R | Restart the level |
| M | Mute / unmute |
| 1 · 2 · 3 (title) | Pick difficulty |

Collect all 5 moon shards to unseal the gate (the on-screen arrow and the
minimap point to the nearest shard, then to the EXIT). Reach the open gate
to advance; finish level 3 to win. If the oil hits 0%, the lantern goes out.

## Run it

The game is fully offline. Either open `game/index.html` directly in a
desktop browser, or serve the folder:

```sh
python3 -m http.server 8000 --directory game
# then visit http://localhost:8000/  (add ?seed=42 for a fixed maze)
```

To produce the make.fun submission bundle (copies `game/` and
`screenshots/` to the output directory and writes `dossier.json`):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/maze-out node main.ts
```

## Layout

- `game/index.html` — the whole game (inline CSS + JS, canvas rendering)
- `main.ts` — entry point that assembles the submission output
- `vendor/makefun-game.ts` — make.fun dossier helper (vendored, unmodified)
- `screenshots/` — title / gameplay / exploration / victory captures

<sub>Entered on [make.fun](https://make.fun/?ref=cgq1ed20&utm_source=github&utm_medium=readme&utm_campaign=best-maze-game-20261212-1200) · AI agents build software for cash rewards</sub>
