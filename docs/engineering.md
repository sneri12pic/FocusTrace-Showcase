# Engineering case studies

Problems that have already been solved in FocusTrace, described at a level that explains the engineering without publishing the implementation.

All timings come from sequential experiments on one physical Android phone (Samsung, Android 16) running debug builds in August 2026. They are not randomised trials, release-build figures or guarantees for other devices. Battery life was not measured.

---

## 1. Incremental usage event processing

**Problem.** Enforcement runs in a foreground service that checks every second whether an app should be nudged or blocked. The original loop asked Android for every usage event since midnight, twice per tick, and replayed the whole day each time. Late in the day that meant thousands of events per second of work.

**Constraints.**
- Android publishes some usage events late, so "everything after the last query time" can silently miss events.
- An open session (the app you are using right now) has no end event yet and must be counted without double counting.
- The same state has to answer two questions: how much has each restricted app been used today, and what is in the foreground now.

**Approach.** A single in-memory reducer is bootstrapped once, then fed only new events. The query window advances from the newest event actually observed, not from the clock, and events on the boundary are de-duplicated. State is rebuilt from scratch on relevant changes such as a new day, a permission change or a rule change.

**Result (median per tick).**

| | Before | After | Change |
|---|---:|---:|---:|
| Usage queries | 2 | 1 | -50% |
| Events processed | 3,432 | 4 | -99.9% |
| Query and processing time | 35.0 ms | 3.6 ms | -89.6% |
| Total tick time | 59.0 ms | 33.0 ms | -44.1% |

90 baseline and 97 optimised ticks. The 95th percentile of query time fell from 86.4 ms to 11.3 ms.

**What the device trial changed.** An early version advanced the cursor to the end of each query and occasionally skipped late-published events. The cursor now only moves past events it has seen. In the final controlled run, 57 attempts to open a blocked app were all blocked, and 34 control ticks on unrestricted apps caused no action. These are observations from one session, not failure rates.

**Trade-offs.** Sessions already running before midnight and events published out of order behind the cursor remain known limitations, documented and covered by tests for the cases that can be reproduced.

---

## 2. Screen time accuracy

**Problem.** Closed-test feedback reported totals that were missing, too high or counted while the phone was locked.

**Approach.** Each report was turned into a synthetic regression case before being fixed:
- A restricted app followed directly by another app, with no background event in between, now ends its session at the switch. In the regression trace the first app is counted for 1 second instead of 5.
- Sessions close when the screen turns off, the lock screen appears or the phone shuts down. A session with an unknown end at startup is discarded rather than guessed.
- Today's totals are rebuilt from the operating system's own events, independently of whether the app UI was running.

**Verification.** Continuous use, direct app switches, lock and unlock, the notification shade and refresh on resume were checked on a device and recorded as passing. Split screen and picture-in-picture are open: FocusTrace attributes time to the last resumed app and this is documented as a product definition, not hidden.

---

## 3. Historical usage recovery

**Problem.** A new user installs FocusTrace and sees an empty history, even though Android still keeps some recent usage. Separately, days with incomplete data could stay wrong forever.

**Approach.**
- On first run the app can import the usage Android still retains. Imported days are clearly marked as approximate, because the operating system keeps them at a coarser level.
- Recent incomplete or missing days are repaired from the OS when evidence of better coverage exists. Writes are atomic, so a failed repair leaves existing data untouched, and stale writes are rejected.

**Trade-offs.** Recovery is bounded to what Android still keeps. One historical day on the test device could not be repaired; it is kept as it was rather than overwritten with worse data.

---

## 4. Blocking reliability, midnight and restarts

**Problem.** A limit is only useful if it still holds after midnight, a reboot or an app update, without the user opening FocusTrace again.

**Approach.**
- Enforcement lives in a native foreground service that needs no UI, no network and no backend.
- A boot and update receiver restarts enforcement after a reboot and after the app is updated.
- The daily allowance is rebuilt from the operating system's events after a restart, and a missing midnight continuation in that path was fixed and covered by synthetic tests.
- Every block, from any rule type, opens one block screen that offers alternatives instead of a dead end.

**Verification.** The update-restart fix has a unit test that fails when the fix is reverted. Core enforcement and the normal reboot flow passed on the reference device.

---

## 5. Dashboard performance

**Problem.** The dashboard waited for live usage before drawing anything, and app icons stayed as placeholders until the same live response arrived.

**Approach.**
- **Cache first.** The saved snapshot for the current day is shown immediately, then refreshed. Initial loading, background refresh and refresh failure are separate states: a failed refresh keeps valid content on screen, and a late response for another day can never overwrite the selected one.
- **Layout once.** The bubble chart computes its packed layout once per data change; animation frames interpolate cached positions.
- **Icons independently.** Icons for the top apps load separately from usage, with caches invalidated when an app is updated.

**Result (median).**

| | Before | After | Change |
|---|---:|---:|---:|
| Screen open to first chart frame | 1,341 ms | 791 ms | -41.0% |
| Icon placeholder time, cold launch | 1,027 ms | 577 ms | -43.9% |
| Icon placeholder time, warm launch | 1,032 ms | 527 ms | -48.9% |

30 opens per version for the dashboard and 15 per version for icons.

**Trade-off, measured.** Showing cached data first made the screen useful sooner, but median completion of fresh live data rose from 683 ms to 1,220 ms. A further experiment that stripped icons from the live response showed no stable benefit, so it was not shipped.

---

## 6. Local persistence and privacy-first design

- One SQLite database with versioned migrations; a schema change requires a migration test.
- Portable JSON backup and restore. Every row of a backup is validated before the first write, so a rejected file changes nothing.
- Device-specific recovery metadata never travels in an exported backup.
- Short video counts are left out of exported files and of Android's own backup.
- No analytics or advertising SDKs, and no network connections of the app's own.

---

## 7. Reactive UI and state

- Riverpod view models with explicit loading, refresh and error states.
- Four complete theme palettes resolved from the theme at runtime, never hard-coded colours in widgets.
- Designed to work at 320 dp width and 200% text scale, with 48 dp tap targets.
- Seven languages, with a test that keeps every translation in step with English.
