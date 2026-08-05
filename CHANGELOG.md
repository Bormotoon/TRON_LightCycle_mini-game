# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this
project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-08-05

First public release.

### Added

- Standalone light-cycle game in a single dependency-free HTML file
  (`public/tron-loader.html`): canvas 2D engine, 90°-turn movement, permanent light trails,
  and collision against walls, trails and the progress bar.
- Loading-driven difficulty: six levels, one extra opponent and +15% speed every 20% of
  progress, up to eight riders on the grid.
- Look-ahead opponent AI that probes 26 steps in three directions and takes the roomiest
  route.
- Scoring with distance, kills and level bonuses, plus a personal best persisted in
  `localStorage`.
- CRT presentation: scanlines, flicker, rolling sweep, neon bloom, particle sparks, ring
  shockwaves and screen shake.
- Keyboard controls (arrows, spacebar to pause) and touch controls (tap either screen
  half).
- TanStack Start + React 19 host application that renders the game full-screen, with 404
  and error boundaries.
- Project documentation: README in English and Russian, contributing guide, code of
  conduct, security policy and this changelog.
- GitHub Actions CI running lint, type check and build on every push and pull request,
  plus Dependabot updates for npm and Actions.

[unreleased]: https://github.com/Bormotoon/tron_lightcycle_game/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/Bormotoon/tron_lightcycle_game/releases/tag/v1.0.0
