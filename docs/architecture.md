# Architecture

A high-level view of how FocusTrace is put together. Internal module names, schemas and algorithms are intentionally left out.

## Principles

1. **Local-first.** Usage history, check-ins, settings and rules live in a SQLite database on the device. The Android side keeps its own small local stores, for example for short video counts. The app works fully offline.
2. **Enforcement never depends on the UI.** Nudges, breaks and blocks are decided by a native Android service. They keep working when the Flutter interface is closed, after a reboot and after an app update.
3. **One source of truth per piece of state.** The Flutter app owns history, settings and rules. Android keeps a synced copy of the rules only so it can enforce them without starting the UI.
4. **Small surface area.** Few dependencies, plain models, and a layered structure where dependencies point inwards.

## Components

```mermaid
flowchart TB
    subgraph App["Flutter app (Dart)"]
        direction TB
        P["Presentation: screens, widgets, themes"]
        V["View models (Riverpod)"]
        S["Application services: aggregation, trends, reports"]
        R["Repositories"]
        D["Data sources: SQLite, platform channels"]
        P --> V --> S --> R --> D
        V --> R
    end

    subgraph Native["Android (Kotlin)"]
        direction TB
        U["Usage reader (UsageStats)"]
        E["Foreground enforcement service"]
        A["Accessibility service, optional: Reels and Shorts"]
        B["Block screen and break screen"]
        O["Edge nudges and awareness card"]
        W["Background jobs: daily snapshots, reminders, widget"]
        X["Boot and update receiver"]
        E --> B
        A --> B
        E --> O
        X --> E
    end

    DB[("SQLite")]
    D <--> DB
    D <-- "platform channels" --> U
    D -- "restriction rules" --> E
    E -- "block and break events" --> D
    W --> U
```

| Layer | Responsibility |
|---|---|
| Presentation | Screens, reusable widgets, the four theme palettes |
| View models | Screen state with Riverpod; loading, refresh and error states kept separate |
| Application services | Daily aggregation, trends, report generation |
| Repositories | The boundary between app logic and storage or platform code |
| Data sources | SQLite access and Android platform channels |
| Android native | Usage tracking, enforcement, optional Reels and Shorts blocking and counting, overlays, block and break screens, background work |

The block screen and break screen are Flutter screens running in their own lightweight Android activities, so they share the themes and translations of the main app while being launched by the native service.

## Enforcement flow

```mermaid
sequenceDiagram
    participant User
    participant App as Flutter app
    participant Svc as Enforcement service
    participant OS as Android UsageStats

    User->>App: Sets a preferred time, limit or schedule
    App->>App: Saves the rule locally
    App->>Svc: Syncs rules and starts the service
    loop Every second
        Svc->>OS: Reads new usage events since the last check
        Svc->>Svc: Updates today's per-app totals
        alt Near or past a preferred time
            Svc-->>User: Amber or red screen edge, awareness card
        else Limit reached or schedule active
            Svc-->>User: Block screen with alternatives
        else Long continuous session
            Svc-->>User: Take a break
        end
    end
```

## Data and privacy boundaries

- Usage is stored as per-app daily totals and usage intervals. Raw Android event streams are processed in memory and not stored.
- Restriction events (a block shown, an unblock) are recorded locally for reports and the journey.
- The optional Accessibility service runs only in Instagram, YouTube and TikTok. It checks which screen is open and how far the user scrolls, and stores hourly counts, times counting was off and block times, never captions, names or messages.
- Exported backups are JSON files the user saves and controls. They leave out device-local recovery metadata and short video counts.
- Android's own backup and phone transfer may copy the app's data. Short video counts are excluded.
- The app makes no network connections of its own. See the [Privacy Policy](https://stepandemianenko.dev/focustrace/privacy).

## Experimental and unreleased

These exist in development and are **not** part of the first public release:

| Area | Status |
|---|---|
| Optional cloud sync (Java and Spring Boot backend) | In development; off and hidden in release builds |
| Health Connect workout import | Experimental; excluded from the first release |
| iOS | Partial port, not released |
| Windows active-window tracking | Desktop prototype, not released |

Nothing in the released app depends on any of these.
