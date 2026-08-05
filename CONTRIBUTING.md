# Contributing

Thanks for taking the time to help. This is a small project, so the process is short.

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Ways to help

- **Report a bug** — open a [bug report](https://github.com/Bormotoon/tron_lightcycle_game/issues/new?template=bug_report.yml).
  Browser, OS and a way to reproduce it are what make a report actionable.
- **Suggest a feature** — open a [feature request](https://github.com/Bormotoon/tron_lightcycle_game/issues/new?template=feature_request.yml).
  Gameplay ideas are welcome; so are ports, themes and integrations.
- **Send a pull request** — for anything larger than a typo, please open an issue first so
  we can agree on the direction before you spend time on it.
- **Report a vulnerability** — privately, see [SECURITY.md](SECURITY.md).

## Development setup

Requires [Bun](https://bun.sh) 1.2 or newer.

```sh
git clone https://github.com/<your-username>/tron_lightcycle_game.git
cd tron_lightcycle_game
bun install
bun run dev
```

The game itself lives entirely in [`public/tron-loader.html`](public/tron-loader.html).
You can iterate on it by opening that file in a browser — no build step involved. The
React app in `src/` only hosts it.

## Before you open a pull request

Run the same checks CI runs:

```sh
bun run lint        # ESLint, with Prettier enforced as a rule
bun run typecheck   # tsc --noEmit
bun run build       # production build
```

`bun run format` fixes formatting automatically. Note that `public/tron-loader.html` and
the generated `src/routeTree.gen.ts` are excluded from Prettier on purpose — see
[`.prettierignore`](.prettierignore).

Gameplay changes cannot be covered by the automated checks, so please play at least one
full run (all six difficulty levels, i.e. to 100% loading) and say so in the PR
description, including the browser you used.

## Pull request guidelines

- Branch off `main` and keep one logical change per PR.
- Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) for commit
  messages: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `perf:`, `ci:`.
- Update [`CHANGELOG.md`](CHANGELOG.md) under `## [Unreleased]` for anything user-visible.
- Include a before/after screenshot or clip for visual changes.
- Fill in the pull request template — it is short on purpose.

## Style

- Prettier and ESLint are the source of truth for `src/`; do not hand-format.
- The standalone game file is intentionally dependency-free, ES5-flavoured and
  single-file. Keep it that way: no bundler, no framework, no external assets, no network
  calls. It has to keep working when opened straight from disk.
- Keep the game readable at 60 fps on a low-end laptop — this thing runs _during_ loading,
  it must never be the reason a page feels slow.

## Do not rewrite published history

This repository is connected to [Lovable](https://lovable.dev), which syncs from the
pushed branch. Force pushes, rebases and amended commits that were already published break
that sync and can lose project history. See [AGENTS.md](AGENTS.md).
