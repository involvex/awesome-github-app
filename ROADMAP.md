# Roadmap

Awesome GitHub App is a mobile-first GitHub client. This file is the living plan: ship the next unchecked `## Now` item, then move it to `## Done`.

How to read this:

- **Now** — current program and the next follow-ups that unblock it
- **Next** — high-impact product work
- **Later** — larger or lower-urgency bets
- **Done** — completed work, including items migrated from [`suggestions.md`](./suggestions.md) and [`Plan.md`](./Plan.md)
- **Suggested repo additions** — hygiene that makes shipping safer

Historical backlog: [`suggestions.md`](./suggestions.md). Release history: [`CHANGELOG.md`](./CHANGELOG.md).

## Now

- [x] Upgrade to Expo SDK 58 (React Native 0.88, React 19.3)
- [x] Unify theming into GitHub Light/Dark, Glass Light/Dark, and Midnight OLED
- [ ] Finish React Native Strict TypeScript API migration and remove any temporary deep-import opt-out before SDK 59
- [ ] Evaluate Expo Router NativeTabs against the current JavaScript tabs
- [ ] Evaluate React Compiler on the Expo 58 toolchain
- [ ] Add a PR-time CI workflow that runs `typecheck`, `lint`, and `test`

## Next

- [ ] Deep-link notifications to the underlying issue or pull request (FEAT-010)
- [ ] Add Contributors and Stargazers tabs on repo detail (FEAT-013)
- [ ] Finish wiring the in-app file viewer (`FileViewer.tsx`, FEAT-014)
- [ ] Add issue and pull request comments (FEAT-046)
- [ ] Expand hook and screen tests (FEAT-002, FEAT-006, FEAT-043, FEAT-044)
- [ ] Support organization profiles (FEAT-018)
- [ ] Add a custom accent-color picker as a theme follow-up
- [ ] Complete iOS home-screen widgets (FEAT-031)

## Later

- [ ] Repo insights tab (FEAT-017)
- [ ] In-repo code search (FEAT-032)
- [ ] GitHub Projects, Discussions, and Wiki (FEAT-023, FEAT-022, FEAT-024)
- [ ] Multi-account switching (FEAT-021)
- [ ] Tablet two-pane layout (FEAT-034)
- [ ] Command palette (FEAT-037)
- [ ] Offline mode with cached data (FEAT-036)
- [ ] Observability with `expo-observe` or PostHog
- [ ] Evaluate `expo-widgets` on Android against `react-native-widget-extension`
- [ ] Sync Android widget palettes with the in-app theme engine
- [ ] Track Expo SDK 59
- [ ] Storybook or component explorer (FEAT-040)

## Done

- [x] Issues and pull request tabs plus list screens
- [x] Releases tab on repo detail
- [x] Skeleton loaders on list screens
- [x] Optimistic star/watch updates
- [x] Search history and autocomplete
- [x] Haptic feedback on interactive controls
- [x] Android home-screen widgets foundation
- [x] Rate-limit warning UI
- [x] Expo SDK 58 upgrade
- [x] Five-theme engine with hybrid glass surfaces

## Suggested repo additions

Already present: issue/PR templates and `FUNDING.yml`.

- [ ] PR-time CI for `bun run typecheck`, `bun run lint`, and `bun run test` (today PR workflows only assemble Android APKs)
- [ ] Dependabot for bun and GitHub Actions, or a Renovate config
- [ ] `CODEOWNERS`
- [ ] Node version pin (`.nvmrc` and `engines`) targeting Node 22 LTS for SDK 58
- [ ] `docs/adr/` with ADR-001 for the theme-engine decision
- [ ] Release-notes automation around the existing conventional-changelog script
