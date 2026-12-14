# Testing and validation

FocusTrace is checked at four levels: automated tests, device experiments, structured device protocols and feedback from closed testing.

## Automated checks

Every push runs continuous integration with:

- Dart formatting and Flutter static analysis.
- Flutter unit and widget tests.
- Android JVM unit tests (including Robolectric) and Android lint.
- A debug APK build.

On 14 December 2026 the development branch recorded 495 passing Flutter tests (1 skipped) and 179 Android unit tests with no failures (1 skipped).

What the tests focus on:

| Area | Examples |
|---|---|
| Usage accounting | Missing or duplicate lifecycle events, late-published events, app switches without a background event, screen off and lock, day and clock changes, restart reconstruction |
| Enforcement | Rules that should block and rules that should not; restart after reboot and after an app update |
| Dashboard state | Cache-first display, failed refresh, stale responses, exact day selection |
| Data safety | Backup validation, rejection of malformed files without partial writes, schema migrations |
| Localisation | Every translation keeps the same keys and placeholders as English |

Regression tests are written so they fail when the fix is reverted, which was checked for some of the key fixes.

## Device experiments

Performance changes were measured on a physical phone with repeated, timed captures before and after each change, keeping raw measurements, medians and 95th percentiles. Results and their limits are in [engineering.md](engineering.md). An older, lower-end device (Android 14, 32-bit) was also measured as a separate baseline with six weeks of imported history.

## Device protocols

Behaviour that unit tests cannot prove is checked on a real device with written scenarios: continuous use, direct app switches, lock and unlock, the notification shade, refresh on resume, reboot and update recovery. Each scenario is recorded as passed, failed or not yet run. Unverified scenarios such as split screen and picture-in-picture are listed as open, not as passed.

## Closed testing

An early closed test had 12 testers (5 English-speaking, 7 Ukrainian or Russian-speaking). Their survey reported:

- Ease of use: 4.42 out of 5.
- Readiness: 4.33 out of 5.
- 9 of 12 said they were likely to keep using it.

This is a small sample on an earlier build, and the figures are the survey's own aggregates. Each reported problem (missing usage, wrong totals, time counted in the background, a limit bypass) was triaged, reproduced as a synthetic test where possible and fixed.

## Release gates

Before the first production release, a written set of gates must pass on the release candidate itself, including tracking accuracy against Android's own figures, battery impact over 24 hours, Android vitals thresholds, accessibility in all four themes, database migrations and backup round trips. Accuracy and battery thresholds will be set from measured baselines, not estimates. No effectiveness claim (less unwanted use, more control) will be made until it has been studied.
