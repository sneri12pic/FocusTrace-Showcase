/*
 * FocusTrace product evolution: milestone data.
 *
 * Every build on the timeline is one entry in MILESTONES, oldest first.
 * The page (index.html + progression.js) renders whatever is here, so adding
 * a build means adding an entry and its screenshots. See README.md in this
 * folder for the step-by-step guide.
 *
 * Images live in img/full (720 px wide) and img/thumb (360 px wide), both WebP,
 * named "<id>-<screen>.webp". Use the same name in both folders.
 */

/* Screens compared across every build in the "Scrub one screen" view.
 * A milestone without one of these screens shows a placeholder instead. */
window.FT_SCREENS = [
  { key: "dashboard", label: "Dashboard" },
  { key: "detail", label: "App detail" },
  { key: "restrictions", label: "Restrictions" },
  { key: "reports", label: "Reports" }
];

window.FT_MILESTONES = [
  {
    id: "00",
    date: "2026-08-18",
    build: "v1.0.5",
    source: "rebuilt from tag v1.0.5",
    tag: "Starting point",
    title: "Where did my time go?",
    summary: "The first release answered one question. Usage Bubbles sized each app by time spent, a list showed day and week changes, and simple restrictions could block an app for the rest of the day.",
    story: {
      problem: "Android's own screen-time view is a list of numbers that is easy to ignore.",
      change: "Usage Bubbles as the home screen, per-app detail with a 7-day chart, simple daily limits and routines, weekly, monthly and yearly reports.",
      why: "A picture of the day is quicker to read than a table. The same month, the enforcement loop was rebuilt to process only new usage events (from 3,432 to 4 events per tick, measured on one device)."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: []
  },
  {
    id: "01",
    date: "2026-10-11",
    build: "dev build",
    source: "rebuilt from commit 71fce04",
    title: "Lessons from the closed test",
    summary: "September's closed test with 12 testers reported missing usage, wrong totals and time counted in the background. This build carries those fixes, plus app categories and a regrouped Settings with backup export and import.",
    story: {
      problem: "Testers saw totals that were missing, too high, or counted while the phone was locked.",
      change: "Each report became a synthetic regression test before it was fixed: sessions now end at a direct app switch, at screen-off and at the lock screen.",
      why: "Every fix stays covered by a test, so later work can't quietly bring the bug back."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [{ file: "settings-2", caption: "Settings: data stays on the phone, with export and import" }]
  },
  {
    id: "02",
    date: "2026-10-15",
    build: "dev build",
    source: "rebuilt from commit 0622914",
    prs: "#40, #41",
    title: "History from day one",
    summary: "App detail gained a month calendar heat map and a merged summary card. New installs can now import the usage Android still keeps, so a new user doesn't start with an empty history.",
    story: {
      problem: "A new user installed FocusTrace and saw nothing, even though Android still holds some recent usage.",
      change: "An import of that retained usage on first run. Imported days are clearly marked as approximate.",
      why: "Android keeps older usage at a coarser level, so saying so is more honest than presenting it as exact."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [{ file: "app-detail-2", caption: "Month calendar heat map in app detail" }]
  },
  {
    id: "03",
    date: "2026-10-23",
    build: "dev build",
    source: "rebuilt from commit c253855",
    tag: "Restrictions redesign",
    title: "You choose how hard it is to unblock",
    summary: "Restrictions were rebuilt around choosing apps to limit, block routines and an unblocking difficulty for every rule.",
    story: {
      problem: "Unblocking was a single tap, which made a limit easy to dismiss without thinking.",
      change: "Every rule gets a difficulty: Easy asks for confirmation, Moderate adds a five-minute wait, Hard stays locked until the block ends.",
      why: "The friction is chosen by the user, never imposed. There are no passwords and no lockouts beyond what they picked."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "restriction-setup", caption: "Limit sheet with unblocking difficulty" },
      { file: "routine-create", caption: "Creating a block routine" }
    ]
  },
  {
    id: "04",
    date: "2026-10-26",
    build: "dev build",
    source: "rebuilt from commit b7fde21",
    prs: "#53",
    title: "A 24-hour view of each app",
    summary: "App detail gained a 24-hour usage dial that shows when in the day an app was used, not only how long. The restriction sheet got its schedule dial and duration presets.",
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [{ file: "restriction-setup", caption: "Moderate: wait five minutes to unblock" }]
  },
  {
    id: "05",
    date: "2026-10-26",
    build: "build 15",
    source: "saved APK",
    prs: "#55, #56",
    tag: "New identity",
    title: "Quiet Path",
    summary: "The placeholder \"F\" launcher icon was replaced by Quiet Path, a stepped path rising to a dot: small steps toward somewhere you want to be. This build also tried an optional Health Connect workout import.",
    story: {
      problem: "The icon said nothing about what the app is for.",
      change: "A new launcher icon and splash screen.",
      why: "The mark carries the product's idea: progress in small steps, not a fight. The Health Connect import was later removed from the first release to keep it focused (see Dec 17)."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "launcher-icon", caption: "Quiet Path icon on the home screen (bottom right)" },
      { file: "settings", caption: "Health Connect in Settings, later removed" }
    ]
  },
  {
    id: "06",
    date: "2026-11-01",
    build: "build 24",
    source: "rebuilt from commit 0a3a5b2",
    prs: "#58",
    title: "When in the day, not just how much",
    summary: "Busiest hours became a swipeable card that shows the same data as bars or as a smooth curve.",
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "busiest-hours-bars", caption: "Busiest hours as bars" },
      { file: "busiest-hours-curve", caption: "Busiest hours as a curve" }
    ]
  },
  {
    id: "08",
    date: "2026-11-25",
    build: "build 42",
    source: "saved APK",
    tag: "Gentle before strict",
    title: "Preferred usage time and themes",
    summary: "A soft daily target per app or category, with an amber screen edge when you are close and a red one once you are past it. Nothing gets blocked. Paper and Peach Rose joined Midnight as complete themes.",
    story: {
      problem: "Hard blocks are all or nothing. They tend to work for a week and then get switched off.",
      change: "Preferred usage time: amber about five minutes before the target, red at or past it, and a rising double vibration on red.",
      why: "Awareness comes before blocking. The vibration was tuned to feel like a warning rather than a message notification."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "preferred-usage-time", caption: "Setting a preferred usage time" },
      { file: "theme-picker", caption: "Theme picker" },
      { file: "theme-paper-home", caption: "Paper theme" },
      { file: "theme-peach-rose-home", caption: "Peach Rose theme" }
    ]
  },
  {
    id: "09",
    date: "2026-12-02",
    build: "dev 64",
    source: "saved APK",
    prs: "#67, #68",
    title: "A first run that explains itself",
    summary: "A six-page onboarding with a theme picker and a first preferred usage time, then each permission with the reason next to it. The Sage theme completed the set of four.",
    story: {
      change: "Onboarding explains the idea first, lets you choose a look and one small first goal, then asks for each permission with the reason it is needed.",
      why: "Small suggested first steps support a feeling of competence, and choosing the theme and the goal keeps the user in charge."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "onboarding-1", caption: "Onboarding welcome with theme choice" },
      { file: "onboarding-3", caption: "Onboarding: a first preferred time" },
      { file: "onboarding-5", caption: "Onboarding: each permission with its reason" }
    ]
  },
  {
    id: "10",
    date: "2026-12-05",
    build: "dev 71",
    source: "saved APK",
    prs: "#69, #70, #71",
    title: "Honest comparisons",
    summary: "Every usage card now compares the day with the previous day, the last 7 days and the last 30 days. Screen time patterns show the day as a timeline. Opening an app near or over its preferred time shows an awareness card.",
    story: {
      problem: "A percentage change with no baseline is a made-up number.",
      change: "Comparison panels with up and down arrows, and a neutral dash with \"No data\" wherever there is nothing to compare against.",
      why: "Honest numbers build more trust than dramatic ones."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "home-yesterday-list", caption: "Usage cards with the comparison panel" },
      { file: "screen-time-patterns-yesterday", caption: "Screen time patterns timeline" }
    ],
    gap: "The awareness card is triggered by real app opens and could not be captured on the emulator."
  },
  {
    id: "11",
    date: "2026-12-07",
    build: "dev 87",
    source: "saved APK",
    tag: "The hippo arrives",
    title: "Breaks and reflection",
    summary: "Take a break offers a pause after a long continuous stretch in the apps you care about. A weekly reflection asks how the week felt, illustrated by a hippo companion. Tapping a bubble now opens a popup with a Details button.",
    story: {
      problem: "Long sessions build momentum that a limit alone doesn't interrupt.",
      change: "Break reminders only for watched apps (those with a limit or preferred time, plus any you add). Reopening the app doesn't dismiss a break, and the interval halves once you are past your preferred time.",
      why: "A companion feels less judgemental than a warning, which supports relatedness rather than guilt."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "weekly-reflection-1", caption: "Weekly reflection" },
      { file: "bubble-tooltip", caption: "Bubble popup with Details" }
    ]
  },
  {
    id: "12",
    date: "2026-12-08",
    build: "dev 98",
    source: "saved build",
    title: "How did today feel?",
    summary: "A daily check-in asks how the day felt, separate from the numbers. Swiping an app card pauses that app for a while. Every block now opens one block screen that suggests somewhere else to go.",
    story: {
      problem: "A block screen that only says no is a dead end, and people back out of dead ends.",
      change: "One block screen for every rule type, with a short list of alternative apps you picked yourself (shown at Dec 17).",
      why: "Redirecting is kinder than refusing, and the alternatives are the user's own choice."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "daily-check-in", caption: "Daily check-in" },
      { file: "quick-block-swipe", caption: "Swipe a card to quick-block" },
      { file: "take-a-break-settings", caption: "Take a break settings" }
    ]
  },
  {
    id: "13",
    date: "2026-12-09",
    build: "dev 104",
    source: "saved build",
    title: "Reminders you opt into",
    summary: "Six reminders, all off by default: evening check-in, more screen time than usual, weekly reflection, a schedule about to start, reopening the same app five times in ten minutes, and wind down. Quiet hours apply, with at most three a day. Tapping an app on the timeline highlights every stretch it was used.",
    story: {
      problem: "Notifications are the fastest way to become another app that people mute.",
      change: "An opt-in reminder engine with quiet hours and a daily cap.",
      why: "Gentle notifications, and only the ones the user turns on."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "reminders-settings", caption: "Reminders" },
      { file: "timeline-app-highlight", caption: "Timeline with one app highlighted" }
    ]
  },
  {
    id: "14",
    date: "2026-12-10",
    build: "dev 114",
    source: "saved APK",
    tag: "Reports redesign",
    title: "Reports, rebuilt",
    summary: "Reports moved to Week, Month and Year tabs with peak usage, a usage breakdown and slimmer charts, sized to match the app detail screen.",
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports-week" },
    extras: [
      { file: "reports-month", caption: "Reports: Month" },
      { file: "reports-year", caption: "Reports: Year" }
    ]
  },
  {
    id: "15",
    date: "2026-12-13",
    build: "dev 121",
    source: "saved APK",
    tag: "Focus journey",
    title: "Progress, not punishment",
    summary: "A fourth tab, Focus journey, brings the week together: how you felt, days within your goals, breaks taken and milestones reached. Reports gained a custom date range.",
    story: {
      problem: "Streaks turn a bad day into a lost streak, and a lost streak into giving up.",
      change: "A weekly view built on how the week felt and what helped, with milestones that can't be lost.",
      why: "Visible progress supports competence. Nothing on the screen punishes a bad day."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports-week" },
    extras: [
      { file: "journey", caption: "Focus journey" },
      { file: "reports-custom-range", caption: "Reports custom range" }
    ]
  },
  {
    id: "16",
    date: "2026-12-15",
    build: "dev 131",
    source: "saved APK",
    prs: "#73, #112, #117, #118, #119, #121, #122, #123",
    tag: "Consolidation",
    title: "Making it reliable",
    summary: "The first phase of a product audit focused on reliability rather than features: regression tests for critical user journeys, migration tests from every historical database version, privacy regression tests, local flags for unfinished features, and an accessibility pass.",
    story: {
      problem: "Two months of fast feature work had left rough edges: navigation defects, empty states and small tap targets.",
      change: "Fixes backed by tests, plus layouts that work at 320 dp width and 200% text, with 48 dp tap targets. Navigation became round, icon-only buttons.",
      why: "A wellbeing app that loses data or can't be used with large text fails the people it is for."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [{ file: "journey", caption: "Focus journey after the accessibility pass" }]
  },
  {
    id: "17",
    date: "2026-12-17",
    build: "dev 139",
    source: "saved build",
    prs: "#130, #131, #137",
    tag: "Latest",
    title: "Simpler on the surface, deeper underneath",
    summary: "A feature inventory looked for overlaps. Insight cards moved from Restrictions into Reports, Health Connect left the first release, and the timeline now joins stretches of the same app separated by gaps of up to two minutes. The Journey tiles gained a weekly screen time line.",
    story: {
      problem: "Features had started to overlap: the same insight lived on two screens.",
      change: "Each insight now has one home. Health Connect, outside the first release's scope, was removed from it.",
      why: "The guiding principle: immediately useful for casual users, meaningful depth for those who explore."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" },
    extras: [
      { file: "journey", caption: "Focus journey with weekly tiles" },
      { file: "block-screen", caption: "Block screen that suggests somewhere else to go" },
      { file: "onboarding-1", caption: "Onboarding welcome with the hippo" },
      { file: "theme-sage-home", caption: "Sage theme (Settings)" },
      { file: "theme-paper-home", caption: "Paper theme" },
      { file: "theme-peach-rose-home", caption: "Peach Rose theme" }
    ]
  }
];
