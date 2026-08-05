# Security Policy

## Supported versions

This is a small single-page game. Only the latest release on `main` receives fixes.

| Version | Supported |
| ------- | --------- |
| 1.x     | ✅        |
| < 1.0   | ❌        |

## Reporting a vulnerability

**Please do not open a public issue for security problems.**

Report privately through GitHub Security Advisories:
[Report a vulnerability](https://github.com/Bormotoon/tron_lightcycle_game/security/advisories/new).

Please include:

- what the issue is and how to reproduce it,
- affected files or dependencies,
- the impact you think it has,
- a suggested fix, if you have one.

You can expect an acknowledgement within 7 days and a status update within 30 days. If a
fix is warranted, it lands in a patch release and the advisory is published with credit to
you, unless you prefer to stay anonymous.

## Scope

The game runs entirely client-side: no accounts, no server-side state, no network requests
from the game file, and the only persisted data is a high score in `localStorage`. The
realistic attack surface is therefore:

- the hosting React/TanStack Start app and its SSR entry points (`src/server.ts`,
  `src/start.ts`),
- the npm/Bun dependency tree,
- the build and release workflows in `.github/workflows/`.

Findings in those areas are in scope. Missing security headers on a third-party preview
deployment you do not control are not.
