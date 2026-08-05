<div align="center">

# TRON Light Cycle Game

**A neon light-cycle arcade that turns any progress bar into the Grid.**

Ride a light cycle around a loading bar, outlive the rival programs, and try not to be
derezzed before the system finishes booting.

[![CI](https://github.com/Bormotoon/tron_lightcycle_game/actions/workflows/ci.yml/badge.svg)](https://github.com/Bormotoon/tron_lightcycle_game/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-22e6ff.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-149eca.svg?logo=react&logoColor=white)](https://react.dev)
[![TanStack Start](https://img.shields.io/badge/TanStack-Start-ff9d2e.svg)](https://tanstack.com/start)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-5cff9d.svg)](CONTRIBUTING.md)

[Русская версия](README.ru.md) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

<img src="docs/screenshots/menu.png" alt="Title screen: the word TRON in glowing cyan over a CRT grid, with the briefing and a &quot;ride into the grid&quot; button" width="900">

</div>

## What is this?

Waiting for a loading bar is dead time. This project fills it with a game.

A self-contained HTML canvas game renders a TRON-style light-cycle duel **around** a
progress bar: the bar is a solid obstacle in the middle of the arena, the loading
percentage drives the difficulty curve, and the run lasts exactly as long as you avoid
crashing. It ships both as a standalone file you can drop into any loading screen and as
a small React app that hosts it.

The in-game text is Russian; everything else here is English.

## Features

- **Real light-cycle rules** — 90° turns only, permanent light walls, no brakes.
- **The progress bar is the arena** — it sits at the center as a lethal obstacle, so the
  playfield is a ring you have to survive inside of.
- **Difficulty tied to loading** — every 20% of progress adds one opponent and +15% speed,
  up to 6 levels and 8 riders on the grid.
- **Look-ahead AI** — opponents probe 26 steps ahead in three directions and pick the
  roomiest escape, so they hunt for space instead of driving into walls.
- **Score, distance and a local best** — kills are worth 100, levels 50, distance 1 per
  10 px; the record is kept in `localStorage`.
- **CRT presentation** — scanlines, flicker, a rolling sweep, neon bloom, particle bursts,
  ring shockwaves and screen shake on every crash.
- **Keyboard and touch** — arrow keys and spacebar on desktop, tap left/right half on
  mobile.
- **Zero dependencies in the game itself** — one HTML file, plain canvas 2D, no build step,
  no assets, no network calls.

## Screenshots

|                                                                Mid-run, level 4                                                                 |                                                        Derezzed                                                         |
| :---------------------------------------------------------------------------------------------------------------------------------------------: | :---------------------------------------------------------------------------------------------------------------------: |
| <img src="docs/screenshots/gameplay.png" alt="Gameplay: several colored light trails cross the grid around a glowing progress bar" width="440"> | <img src="docs/screenshots/gameover.png" alt="Game over screen reading Деактивирован with the final score" width="440"> |

## How to play

| Input                               | Action                   |
| ----------------------------------- | ------------------------ |
| <kbd>←</kbd> / <kbd>→</kbd>         | Turn 90° left / right    |
| <kbd>Space</kbd>                    | Pause / resume           |
| <kbd>Space</kbd> / <kbd>Enter</kbd> | Start a new run          |
| Tap left / right screen half        | Turn 90° (touch devices) |

Rules of the Grid:

1. You never stop moving and you can only turn in right angles.
2. Walls, the progress bar and **every** light trail — yours included — are lethal. Only
   the last 10 samples right behind your own cycle are safe.
3. Every 20% of loading spawns one more program and raises everyone's speed by 15%.
4. The bar fills over 60 seconds and then reads "System ready" — riding past that point is
   the goal, but nothing stops the grid: a run only ends when you crash.
5. Score is `distance / 10 + kills × 100 + level × 50`.

## Quick start

Requires [Bun](https://bun.sh) 1.2+ (the repo ships a `bun.lock`).

```sh
git clone https://github.com/Bormotoon/tron_lightcycle_game.git
cd tron_lightcycle_game
bun install
bun run dev
```

Open the printed URL — the app renders the game full-screen.

Want the game alone, with no toolchain at all? Open
[`public/tron-loader.html`](public/tron-loader.html) directly in a browser. It works from
the file system.

### Scripts

| Script                 | What it does                         |
| ---------------------- | ------------------------------------ |
| `bun run dev`          | Vite dev server with HMR             |
| `bun run build`        | Production build                     |
| `bun run preview`      | Serve the production build locally   |
| `bun run lint`         | ESLint (includes Prettier as a rule) |
| `bun run typecheck`    | `tsc --noEmit`                       |
| `bun run format`       | Rewrite files with Prettier          |
| `bun run format:check` | Verify formatting without writing    |

## Use it as your own loading screen

`public/tron-loader.html` is deliberately self-contained, so embedding it is one tag:

```html
<iframe
  src="/tron-loader.html"
  title="Loading…"
  style="border: 0; width: 100%; height: 100%"
></iframe>
```

Then tune it to your app:

| What                   | Where                                      | Default          |
| ---------------------- | ------------------------------------------ | ---------------- |
| Loading duration       | `loadDur` in the inline script             | `60000` ms       |
| Base speed             | `BASE_SPEED`                               | `2.6` px / frame |
| Speed growth per level | `Math.pow(1.15, level)` in `applyLevel()`  | +15%             |
| Starting opponents     | the `addOpponent()` loop in `reset()`      | 3                |
| Opponent colors        | `AI_COLORS`                                | 7 neon hues      |
| Palette                | `--cyan`, `--orange`, `--bg` CSS variables | TRON cyan/orange |
| Arena padding          | `WALL`                                     | `14` px          |

To drive the bar from real loading progress instead of a timer, replace the
`progress = (now - tStart) / loadDur` line in `loop()` with your own 0…1 value.

## Project structure

```
public/
  tron-loader.html     the entire game: markup, CRT styling, canvas engine
  favicon.ico          site icon
  robots.txt
src/
  routes/
    __root.tsx         document shell, error and 404 boundaries, <head> metadata
    index.tsx          the page that embeds the game
  components/ui/       shadcn/ui component library (unused by the game itself)
  lib/                 error capture and reporting helpers
  router.tsx           TanStack Router setup
  server.ts, start.ts  SSR entry points
docs/screenshots/      images used by this README
```

## Tech stack

[TanStack Start](https://tanstack.com/start) · [React 19](https://react.dev) ·
[TypeScript](https://www.typescriptlang.org) · [Vite](https://vite.dev) ·
[Tailwind CSS v4](https://tailwindcss.com) · [shadcn/ui](https://ui.shadcn.com) ·
[Bun](https://bun.sh)

The game engine itself uses none of them — it is plain canvas 2D in a single file.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) for
the workflow and the local checks, and note that this project follows a
[Code of Conduct](CODE_OF_CONDUCT.md). Security reports go through
[SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Bormotoon

## Acknowledgements

Inspired by the light-cycle sequences of _TRON_ (1982) and _TRON: Legacy_ (2010). This is
an unofficial fan project and is not affiliated with, endorsed by, or sponsored by The
Walt Disney Company; _TRON_ and related marks belong to their respective owners.
