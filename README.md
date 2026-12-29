<p align="center">
  <img src="assets/branding/focustrace-icon-1024.png" width="112" alt="FocusTrace logo: a stepped path rising to a dot" />
</p>

<h1 align="center">FocusTrace</h1>

<p align="center">
  A calm, local-first screen-time app for Android.<br />
  See where your time goes, set the limits you choose, and build habits that feel right for you.
</p>

> FocusTrace is a real, working Android app, currently in closed testing on Google Play. Its source code lives in a private repository. This repository is a public showcase of the product and its engineering: screenshots from the actual app, architecture, case studies and test results. Nothing here is open source; see [LICENSE](LICENSE).

<p align="center">
  <img src="https://img.shields.io/badge/Flutter-02569B?style=flat-square&logo=flutter&logoColor=white" alt="Flutter" />
  <img src="https://img.shields.io/badge/Dart-0175C2?style=flat-square&logo=dart&logoColor=white" alt="Dart" />
  <img src="https://img.shields.io/badge/Kotlin-7F52FF?style=flat-square&logo=kotlin&logoColor=white" alt="Kotlin" />
  <img src="https://img.shields.io/badge/Android-34A853?style=flat-square&logo=android&logoColor=white" alt="Android" />
  <img src="https://img.shields.io/badge/Riverpod-00B4AB?style=flat-square" alt="Riverpod" />
  <img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/Material%203-757575?style=flat-square&logo=materialdesign&logoColor=white" alt="Material 3" />
  <img src="https://img.shields.io/badge/Gradle-02303A?style=flat-square&logo=gradle&logoColor=white" alt="Gradle" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=githubactions&logoColor=white" alt="GitHub Actions" />
</p>

<p align="center">
  <img src="assets/screenshots/midnight/dashboard.png" width="210" alt="Usage Bubbles dashboard in the Midnight theme" />
  <img src="assets/screenshots/midnight/app-details.png" width="210" alt="App detail view in the Midnight theme" />
  <img src="assets/screenshots/midnight/app-details-charts.png" width="210" alt="App detail charts in the Midnight theme" />
  <img src="assets/screenshots/midnight/restrictions.png" width="210" alt="Screen time patterns in the Midnight theme" />
</p>
<p align="center">
  <img src="assets/screenshots/midnight/restriction-limit.png" width="210" alt="Restriction sheet with daily limit and unblocking difficulty in the Midnight theme" />
  <img src="assets/screenshots/midnight/restriction-schedule.png" width="210" alt="Restriction sheet with schedule dial in the Midnight theme" />
  <img src="assets/screenshots/midnight/block.png" width="210" alt="Block screen in the Midnight theme" />
</p>
<p align="center">
  <img src="assets/screenshots/midnight/close-to-limit.png" width="210" alt="Amber screen edge when close to a preferred time in the Midnight theme" />
  <img src="assets/screenshots/midnight/over-limit-card.png" width="210" alt="Over-limit card with red screen edge in the Midnight theme" />
</p>
<p align="center">
  <img src="assets/screenshots/midnight/journey.png" width="210" alt="Focus journey in the Midnight theme" />
  <img src="assets/screenshots/midnight/reports.png" width="210" alt="Reports in the Midnight theme" />
  <img src="assets/screenshots/midnight/check-in.png" width="210" alt="Daily check-in in the Midnight theme" />
  <img src="assets/screenshots/midnight/break.png" width="210" alt="Take a break in the Midnight theme" />
</p>

<p align="center"><sub>Midnight theme. Dashboard, app detail, screen time patterns, the restriction sheet (daily limit, schedule, unblocking difficulty), block screen, the amber and red edge with the over-limit card, Focus journey, reports, daily check-in and Take a break. Screenshots from a development build on a real phone.</sub></p>

## Product Evolution

FocusTrace began as a simple way to see where your screen time goes. Over four months of iterative development it grew into a digital wellbeing app that combines usage awareness, gentle interventions, reflection and personal progress.

<p align="center">
  <img src="docs/progression/img/full/00-home-yesterday.webp" width="250" alt="FocusTrace dashboard in August 2026, version 1.0.5: usage bubbles and a list" />
  &nbsp;&nbsp;&nbsp;
  <img src="docs/progression/img/full/12-checkin-dashboard.webp" width="250" alt="FocusTrace dashboard in December 2026, dev build 139: Today with a check-in prompt, Usage Bubbles, categories and Journey" />
</p>
<p align="center"><sub>August · Midnight, Yesterday (v1.0.5) and December · Peach Rose, Today (dev 139). Different usage sessions.</sub></p>

- **August:** version 1.0.5 with Usage Bubbles, per-app detail and simple restrictions.
- **October:** closed-test fixes for missing and inflated totals, import of the usage Android still keeps, restrictions with a user-chosen unblocking difficulty, and the Quiet Path logo.
- **November:** preferred usage time with amber and red screen-edge nudges, and the first complete themes.
- **December:** a new onboarding, honest usage comparisons, Take a break, the daily check-in and weekly reflection, a block screen that suggests alternatives, opt-in reminders, redesigned Reports and the Focus journey, followed by a consolidation phase for tests and accessibility.

**[Explore the interactive timeline →](https://sneri12pic.github.io/FocusTrace-Showcase/progression/)** Explore 17 builds by feature. Switch the latest dashboard to Midnight for a matched historical comparison.

---

## Why FocusTrace

Most screen-time tools treat the phone as something to fight: hard locks, streaks to protect, red numbers that make you feel worse. That approach tends to work for a week and then gets switched off.

FocusTrace starts from a different question: what would help you use your phone the way you actually want to? It shows your usage honestly, lets you decide what "too much" means for you, and nudges gently before it ever blocks. Blocking is there when you ask for it, never as the default.

Tracking, nudges and blocking run on the phone. There is no account and no cloud sync, and FocusTrace sends nothing to the developer.

## What it does

**Understand your usage**
- Usage Bubbles dashboard: today's apps at a glance, where bigger bubbles mean more time.
- Per-app details with daily, weekly and monthly charts, a 24-hour usage clock and a calendar heat map.
- App categories (entertainment, productivity, communication and more) with a category breakdown.
- Screen time patterns: a timeline of when in the day you used your phone.
- Reports for a week, month, year or a custom range, with peak usage times and a usage breakdown.

**Stay in control, on your terms**
- Preferred usage time: a soft daily target for an app or category. An amber screen edge appears when you are close, a red one once you are past it. Nothing is blocked.
- An awareness card when you open an app that is near or over its preferred time.
- Restrictions when you want them: immediate blocks, schedules, daily limits and routines that share one daily allowance across several apps, with a choice of how hard it is to unblock.
- Optional Reels and Shorts blocking, and short video counts for Instagram, YouTube and TikTok, through Android's Accessibility service.
- Quick block: swipe an app card to pause it for a while.
- A block screen that suggests somewhere else to go instead of just saying no.
- Take a break: an optional reminder after a long continuous session in the apps you care about.

**Reflect and grow**
- A daily check-in ("How did today feel?") and a weekly reflection.
- Focus journey: a weekly view of how you felt, days within your goals, and milestones you reached.
- Opt-in reminders with quiet hours and a cap of three a day.

**Yours to keep**
- Four themes: Peach Rose, Midnight, Sage and Paper.
- Seven languages: English, German, Spanish, French, Japanese, Brazilian Portuguese and Ukrainian.
- Portable JSON backup and restore.
- A home screen widget.

## Themes

The same screens in the other three themes.

### Peach Rose

<p align="center">
  <img src="assets/screenshots/peach-rose/dashboard.png" width="200" alt="Usage Bubbles dashboard in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/app-details.png" width="200" alt="App detail view in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/app-details-charts.png" width="200" alt="App detail charts in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/restrictions.png" width="200" alt="Screen time patterns in the Peach Rose theme" />
</p>
<p align="center">
  <img src="assets/screenshots/peach-rose/restriction-limit.png" width="200" alt="Restriction sheet with daily limit and unblocking difficulty in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/restriction-schedule.png" width="200" alt="Restriction sheet with schedule dial in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/block.png" width="200" alt="Block screen in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/over-limit-card.png" width="200" alt="Over-limit card with red screen edge in the Peach Rose theme" />
</p>
<p align="center">
  <img src="assets/screenshots/peach-rose/journey.png" width="200" alt="Focus journey in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/reports.png" width="200" alt="Reports in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/check-in.png" width="200" alt="Daily check-in in the Peach Rose theme" />
  <img src="assets/screenshots/peach-rose/break.png" width="200" alt="Take a break in the Peach Rose theme" />
</p>

### Sage

<p align="center">
  <img src="assets/screenshots/sage/dashboard.png" width="200" alt="Usage Bubbles dashboard in the Sage theme" />
  <img src="assets/screenshots/sage/app-details.png" width="200" alt="App detail view in the Sage theme" />
  <img src="assets/screenshots/sage/app-details-charts.png" width="200" alt="App detail charts in the Sage theme" />
  <img src="assets/screenshots/sage/restrictions.png" width="200" alt="Screen time patterns in the Sage theme" />
</p>
<p align="center">
  <img src="assets/screenshots/sage/restriction-limit.png" width="200" alt="Restriction sheet with daily limit and unblocking difficulty in the Sage theme" />
  <img src="assets/screenshots/sage/restriction-schedule.png" width="200" alt="Restriction sheet with schedule dial in the Sage theme" />
  <img src="assets/screenshots/sage/block.png" width="200" alt="Block screen in the Sage theme" />
  <img src="assets/screenshots/sage/over-limit-card.png" width="200" alt="Over-limit card with red screen edge in the Sage theme" />
</p>
<p align="center">
  <img src="assets/screenshots/sage/journey.png" width="200" alt="Focus journey in the Sage theme" />
  <img src="assets/screenshots/sage/reports.png" width="200" alt="Reports in the Sage theme" />
  <img src="assets/screenshots/sage/check-in.png" width="200" alt="Daily check-in in the Sage theme" />
  <img src="assets/screenshots/sage/break.png" width="200" alt="Take a break in the Sage theme" />
</p>

### Paper

<p align="center">
  <img src="assets/screenshots/paper/dashboard.png" width="200" alt="Usage Bubbles dashboard in the Paper theme" />
  <img src="assets/screenshots/paper/app-details.png" width="200" alt="App detail view in the Paper theme" />
  <img src="assets/screenshots/paper/app-details-charts.png" width="200" alt="App detail charts in the Paper theme" />
  <img src="assets/screenshots/paper/restrictions.png" width="200" alt="Screen time patterns in the Paper theme" />
</p>
<p align="center">
  <img src="assets/screenshots/paper/restriction-limit.png" width="200" alt="Restriction sheet with daily limit and unblocking difficulty in the Paper theme" />
  <img src="assets/screenshots/paper/restriction-schedule.png" width="200" alt="Restriction sheet with schedule dial in the Paper theme" />
  <img src="assets/screenshots/paper/block.png" width="200" alt="Block screen in the Paper theme" />
  <img src="assets/screenshots/paper/over-limit-card.png" width="200" alt="Over-limit card with red screen edge in the Paper theme" />
</p>
<p align="center">
  <img src="assets/screenshots/paper/journey.png" width="200" alt="Focus journey in the Paper theme" />
  <img src="assets/screenshots/paper/reports.png" width="200" alt="Reports in the Paper theme" />
  <img src="assets/screenshots/paper/check-in.png" width="200" alt="Daily check-in in the Paper theme" />
  <img src="assets/screenshots/paper/break.png" width="200" alt="Take a break in the Paper theme" />
</p>

Each theme is a complete palette, not a tint: every screen, chart, category colour and overlay is defined for all four. More in [design philosophy](docs/design-philosophy.md).

## Design philosophy

FocusTrace is built around autonomy rather than control:

- **You choose the goal.** Preferred times are targets you set, not limits imposed on you.
- **Gentle before strict.** Awareness comes first (a glance at your usage, a soft edge, a card). Blocking is opt-in.
- **Honest numbers.** No guilt-inducing scores. Missing data shows as "No data", never a made-up percentage.
- **Progress, not punishment.** The journey and check-ins focus on how you felt and what helped, not on streaks you can lose.
- **Calm by design.** Colour is reserved for meaning. Surfaces stay quiet.

Read more in [docs/design-philosophy.md](docs/design-philosophy.md).

## Technology

| Area | Stack |
|---|---|
| App UI | Flutter (Dart), Material 3, Riverpod |
| Local storage | SQLite with versioned schema migrations |
| Android integration | Kotlin: UsageStats tracking, a foreground enforcement service, block and break screens, overlays, an optional Accessibility service for Reels and Shorts, WorkManager jobs, home screen widget |
| Localisation | Flutter ARB localisation, 7 languages |
| Quality | Flutter unit and widget tests, Android JVM unit tests, Android lint, CI on every push |

The Flutter app has a deliberately small dependency footprint: state management, SQLite, internationalisation and a handful of platform helpers.

## Architecture

```mermaid
flowchart LR
    subgraph Flutter["Flutter app"]
        UI["Screens and widgets"] --> VM["View models (Riverpod)"]
        VM --> Repo["Repositories"]
        Repo --> DB[("SQLite on device")]
    end
    subgraph Android["Android native (Kotlin)"]
        US["UsageStats"] --> Svc["Enforcement service"]
        Svc --> Block["Block and break screens"]
        Svc --> Nudge["Nudges and awareness overlay"]
        Jobs["Background snapshots"] --> US
        Boot["Restart after reboot or update"] --> Svc
    end
    Repo <-- "platform channels" --> US
    Repo -- "rules" --> Svc
```

Tracking, nudges and blocking work entirely on the device, with no network and without the Flutter UI running. More in [docs/architecture.md](docs/architecture.md).

## Engineering highlights

Measured on one physical Android device with debug builds; these are device experiments, not universal guarantees.

| Measurement (median) | Before | After | Change |
|---|---:|---:|---:|
| Usage events processed per enforcement tick | 3,432 | 4 | -99.9% |
| Usage query and processing time per tick | 35.0 ms | 3.6 ms | -89.6% |
| Dashboard open to first chart frame | 1,341 ms | 791 ms | -41.0% |
| App icon placeholder time, cold launch | 1,027 ms | 577 ms | -43.9% |

- **Incremental usage processing:** the enforcement loop processes only new usage events instead of replaying the whole day every second.
- **Cache-first dashboard:** the last saved snapshot appears immediately while live data refreshes in the background. The measured trade-off: live data now completes later.
- **Tracking reliability:** fixes for delayed Android events, app switches without a background event, midnight, device restarts and app updates, each backed by regression tests.
- **Historical recovery:** usage Android still keeps from before installation can be imported, and is marked as approximate.

Case studies with constraints, trade-offs and limits: [docs/engineering.md](docs/engineering.md). How it is tested: [docs/testing.md](docs/testing.md).

## Privacy

- No account, no cloud sync, no analytics, no ads. FocusTrace makes no network connections of its own and sends nothing to the developer.
- Usage data is stored on your phone. It leaves only if you export it, if Android's own backup or phone transfer copies it, or if you write to us.
- FocusTrace reads which apps you used and for how long.
- Blocking Reels and Shorts and counting short videos use Android's Accessibility service. It is optional, works only in Instagram, YouTube and TikTok, and checks which screen is open and how far you scroll. It does not save captions, names, messages or anything you type.
- You can export a backup and delete your local data at any time.

**[Privacy Policy](https://stepandemianenko.dev/focustrace/privacy)** · **[Terms of Use](https://stepandemianenko.dev/focustrace/terms)** · [Overview](docs/privacy.md)

## Status

FocusTrace is in closed testing on Android. A public Google Play listing is not available yet. Features in development that are not part of the first release are listed separately in [docs/architecture.md](docs/architecture.md#experimental-and-unreleased).

## About

FocusTrace is designed and developed independently by Stepan Demianenko. The implementation is proprietary; this repository contains only public product material, documentation and screenshots.

Copyright © 2026 Stepan Demianenko. All rights reserved. See [LICENSE](LICENSE).
