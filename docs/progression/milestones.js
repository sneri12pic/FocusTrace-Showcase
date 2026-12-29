/*
 * FocusTrace product evolution: milestone data.
 *
 * Every build on the timeline is one entry in FT_MILESTONES, oldest first.
 * The page (index.html + progression.js) renders whatever is here, so adding
 * a build means adding an entry and its screenshots. See README.md in this
 * folder for the step-by-step guide.
 *
 * Images live in img/full (720 px wide) and img/thumb (360 px wide), both WebP,
 * named "<id>-<screen>.webp". Use the same name in both folders.
 *
 * Fields
 *   summary   one or two short sentences, always visible
 *   details   "Behind the change": problem / change / why / note, collapsed
 *   major     true gives the milestone a large layout of its own
 *   layout    for major milestones: "spotlight", "themes", "tabs", "wide",
 *             "checkin" (renders the check-in and swipe showcases)
 *   screens   the four screens compared in "Explore the evolution"
 *   extras    screens that were new in this build, shown in the timeline
 */

/* Screens compared across every build in "Explore the evolution".
 * A milestone without one of these screens shows a placeholder instead. */
window.FT_SCREENS = [
  { key: "dashboard", label: "Dashboard" },
  { key: "detail", label: "App detail" },
  { key: "restrictions", label: "Restrictions" },
  { key: "reports", label: "Reports" }
];

var STD = { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports" };

window.FT_MILESTONES = [
  {
    id: "00",
    date: "2026-08-18",
    build: "v1.0.5",
    source: "rebuilt from tag v1.0.5",
    tag: "Where it started",
    major: true,
    layout: "spotlight",
    title: "Usage Bubbles",
    summary: "One question: where did my time go? Each app became a bubble, sized by the time spent in it.",
    details: {
      problem: "Android's own screen-time view is a list of numbers that is easy to ignore.",
      change: "Usage Bubbles as the home screen, per-app detail with a 7-day chart, simple daily limits and routines, and weekly, monthly and yearly reports.",
      why: "A picture of the day is quicker to read than a table. The same month, the enforcement loop was rebuilt to process only new usage events (from 3,432 to 4 events per tick, measured on one device)."
    },
    screens: STD,
    extras: [
      { file: "home-yesterday", caption: "Usage Bubbles home screen" },
      { file: "app-detail", caption: "Per-app detail with a 7-day chart" }
    ]
  },
  {
    id: "01",
    date: "2026-10-11",
    build: "dev build",
    source: "rebuilt from commit 71fce04",
    title: "Lessons from the closed test",
    summary: "Fixes for what 12 closed-test testers reported, plus app categories and a regrouped Settings.",
    details: {
      problem: "Testers saw totals that were missing, too high, or counted while the phone was locked.",
      change: "Each report became a synthetic regression test before it was fixed: sessions now end at a direct app switch, at screen-off and at the lock screen. Settings gained backup export and import.",
      why: "Every fix stays covered by a test, so later work can't quietly bring the bug back."
    },
    screens: STD,
    extras: [{ file: "settings-2", caption: "Settings: data stored on the phone, with export and import" }]
  },
  {
    id: "02",
    date: "2026-10-15",
    build: "dev build",
    source: "rebuilt from commit 0622914",
    prs: "#40, #41",
    title: "History from day one",
    summary: "A month heat map in app detail, and new installs import the usage Android still keeps.",
    details: {
      problem: "A new user installed FocusTrace and saw nothing, even though Android still holds some recent usage.",
      change: "An import of that retained usage on first run. Imported days are clearly marked as approximate.",
      why: "Android keeps older usage at a coarser level, so saying so is more honest than presenting it as exact."
    },
    screens: STD,
    extras: [{ file: "app-detail-2", caption: "Month calendar heat map in app detail" }]
  },
  {
    id: "03",
    date: "2026-10-23",
    build: "dev build",
    source: "rebuilt from commit c253855",
    tag: "Behavioural interventions",
    major: true,
    layout: "spotlight",
    title: "You choose how hard it is to unblock",
    summary: "Every rule gets a difficulty: Easy, Moderate or Hard. The friction is yours to pick.",
    details: {
      problem: "Unblocking was a single tap, which made a limit easy to dismiss without thinking.",
      change: "Easy asks for confirmation, Moderate adds a five-minute wait, Hard stays locked until the block ends. Restrictions were rebuilt around choosing apps, block routines and that difficulty.",
      why: "The friction is chosen by the user, never imposed. There are no passwords and no lockouts beyond what they picked."
    },
    screens: STD,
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
    summary: "A usage dial shows when in the day an app was used, not only how long.",
    details: {
      change: "App detail gained the 24-hour dial. The restriction sheet got its schedule dial and duration presets."
    },
    screens: STD,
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
    summary: "A new icon: a stepped path rising to a dot. Small steps toward somewhere you want to be.",
    details: {
      problem: "The placeholder \"F\" icon said nothing about what the app is for.",
      change: "A new launcher icon and splash screen. This build also tried an optional Health Connect workout import.",
      why: "The mark carries the product's idea: progress in small steps, not a fight. Health Connect was later removed from the first release to keep it focused (Dec 17)."
    },
    screens: STD,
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
    title: "When in the day",
    summary: "Busiest hours became a swipeable card: the same data as bars or as a curve.",
    screens: STD,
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
    tag: "Themes",
    major: true,
    layout: "themes",
    title: "Gentle before strict, in your colours",
    summary: "A soft daily target per app glows amber when you're close and red once you're past it. Paper and Peach Rose joined Midnight.",
    details: {
      problem: "Hard blocks are all or nothing. They tend to work for a week and then get switched off.",
      change: "Preferred usage time: an amber screen edge about five minutes before the target, red at or past it, and a rising double vibration on red. Nothing gets blocked.",
      why: "Awareness comes before blocking. The vibration was tuned to feel like a warning rather than a message notification."
    },
    screens: STD,
    themes: [
      { name: "Midnight", file: "home-yesterday", swatch: "#8ccff0", ink: "#070a10" },
      { name: "Peach Rose", file: "theme-peach-rose-home", swatch: "#f2a7a0", ink: "#2a1715" },
      { name: "Paper", file: "theme-paper-home", swatch: "#096b89", ink: "#f5f7fa" }
    ],
    extras: [
      { file: "preferred-usage-time", caption: "Setting a preferred usage time" },
      { file: "theme-picker", caption: "Theme picker" }
    ]
  },
  {
    id: "09",
    date: "2026-12-02",
    build: "dev 64",
    source: "saved APK",
    prs: "#67, #68",
    title: "A first run that explains itself",
    summary: "Six onboarding pages: the idea, your look, one small first goal, then each permission with its reason. Sage completed four themes.",
    details: {
      why: "Small suggested first steps support a feeling of competence, and choosing the theme and the goal keeps the user in charge."
    },
    screens: STD,
    extras: [
      { file: "onboarding-1", caption: "Welcome, with theme choice" },
      { file: "onboarding-3", caption: "A first preferred time" },
      { file: "onboarding-5", caption: "Each permission with its reason" }
    ]
  },
  {
    id: "10",
    date: "2026-12-05",
    build: "dev 71",
    source: "saved APK",
    prs: "#69, #70, #71",
    tag: "Screen time patterns",
    major: true,
    layout: "wide",
    title: "Your day as a timeline",
    summary: "Screen time patterns lay the day out hour by hour. Every usage card compares honestly with yesterday, last week and last month.",
    details: {
      problem: "A percentage change with no baseline is a made-up number.",
      change: "Comparison panels with up and down arrows, and a neutral dash with \"No data\" wherever there is nothing to compare against. Opening an app near or over its preferred time now shows an awareness card.",
      why: "Honest numbers build more trust than dramatic ones.",
      note: "Choose Preferred usage in Explore to see the amber edge and red card from the showcase."
    },
    screens: STD,
    extras: [
      { file: "screen-time-patterns-yesterday", caption: "Screen time patterns timeline" },
      { file: "home-yesterday-list", caption: "Usage cards with the comparison panel" }
    ]
  },
  {
    id: "11",
    date: "2026-12-07",
    build: "dev 87",
    source: "saved APK",
    tag: "The hippo arrives",
    major: true,
    layout: "spotlight",
    title: "Breaks and reflection",
    summary: "A pause after long stretches in the apps you care about, and a weekly reflection with a hippo companion.",
    details: {
      problem: "Long sessions build momentum that a limit alone doesn't interrupt.",
      change: "Break reminders only for watched apps (those with a limit or preferred time, plus any you add). Reopening the app doesn't dismiss a break, and the interval halves once you are past your preferred time. Tapping a bubble opens a popup with a Details button.",
      why: "A companion feels less judgemental than a warning, which supports relatedness rather than guilt."
    },
    screens: STD,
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
    tag: "Daily check-in",
    major: true,
    layout: "checkin",
    title: "How did today feel?",
    summary: "Screen time tells you how long. A daily check-in helps you remember how it felt.",
    details: {
      problem: "A block screen that only says no is a dead end, and people back out of dead ends.",
      change: "The daily check-in, a swipe on any of today's app cards to pause that app, and one block screen for every rule type that suggests alternative apps you picked yourself.",
      why: "Redirecting is kinder than refusing, and the alternatives are the user's own choice."
    },
    screens: STD,
    /* Feature showcase captured later with dev 139 (see the methodology note). */
    checkin: {
      build: "dev 139",
      dashboard: "checkin-dashboard",
      moods: [
        { key: "initial", label: "Not chosen yet", file: "checkin-initial" },
        { key: "calm", label: "Calm", file: "checkin-calm" },
        { key: "balanced", label: "Balanced", file: "checkin-balanced" },
        { key: "overwhelmed", label: "Overwhelmed", file: "checkin-overwhelmed" }
      ],
      swipe: { before: "swipe-before", after: "swipe-after" }
    },
    extras: [{ file: "take-a-break-settings", caption: "Take a break settings" }]
  },
  {
    id: "13",
    date: "2026-12-09",
    build: "dev 104",
    source: "saved build",
    title: "Reminders you opt into",
    summary: "Six gentle reminders, all off by default, with quiet hours and at most three a day.",
    details: {
      problem: "Notifications are the fastest way to become another app that people mute.",
      change: "Evening check-in, more screen time than usual, weekly reflection, a schedule about to start, reopening the same app five times in ten minutes, and wind down. Tapping an app on the timeline highlights every stretch it was used.",
      why: "Only the reminders the user turns on."
    },
    screens: STD,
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
    major: true,
    layout: "tabs",
    title: "Reports, rebuilt",
    summary: "Week, Month and Year, with peak usage and a usage breakdown.",
    details: {
      change: "Slimmer charts and a weekly reflection entry point, sized to match the app detail screen."
    },
    screens: { dashboard: "home-yesterday", detail: "app-detail", restrictions: "restrictions", reports: "reports-week" },
    tabs: [
      { label: "Week", file: "reports-week" },
      { label: "Month", file: "reports-month" },
      { label: "Year", file: "reports-year" }
    ],
    extras: []
  },
  {
    id: "15",
    date: "2026-12-13",
    build: "dev 121",
    source: "saved APK",
    tag: "Focus journey",
    major: true,
    layout: "spotlight",
    title: "Progress, not punishment",
    summary: "A fourth tab brings the week together: how it felt, goals kept, breaks taken, milestones reached.",
    details: {
      problem: "Streaks turn a bad day into a lost streak, and a lost streak into giving up.",
      change: "A weekly view built on how the week felt and what helped, with milestones that can't be lost. Reports gained a custom date range.",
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
    summary: "A phase of reliability work instead of features: journey tests, migration tests and an accessibility pass.",
    details: {
      problem: "Two months of fast feature work had left rough edges: navigation defects, empty states and small tap targets.",
      change: "Regression tests for critical user journeys, migration tests from every historical database version, privacy regression tests and local flags for unfinished features. Layouts work at 320 dp width and 200% text, with 48 dp tap targets. Navigation became round, icon-only buttons.",
      why: "A wellbeing app that loses data or can't be used with large text fails the people it is for."
    },
    screens: STD,
    extras: [{ file: "journey", caption: "Focus journey after the accessibility pass" }]
  },
  {
    id: "17",
    date: "2026-12-17",
    build: "dev 139",
    source: "saved build",
    prs: "#130, #131, #137",
    tag: "Latest",
    major: true,
    layout: "spotlight",
    title: "From today to the week ahead",
    summary: "Check in above the bubbles, see the week in Journey, or choose where to go when an app is paused.",
    details: {
      problem: "Features had started to overlap: the same insight lived on two screens.",
      change: "Insight cards moved from Restrictions into Reports, Health Connect left the first release, and the timeline joins stretches of the same app separated by gaps of up to two minutes. The Journey tiles gained a weekly screen time line.",
      why: "The guiding principle: immediately useful for casual users, meaningful depth for those who explore."
    },
    screens: STD,
    extras: [
      { file: "block-screen", caption: "Block screen that suggests somewhere else to go" },
      { file: "journey", caption: "Focus journey on a real phone, with a week of check-ins" },
      { file: "onboarding-1", caption: "Onboarding welcome with the hippo" }
    ]
  }
];


/* Rail entries open a feature. Arrows keep the selected screen fixed.
 * Only register actual captures. An @ prefix denotes a standalone example.
 * The check-in demo was captured in dev 139 and filed under milestone 12. */
window.FT_TOUR = {
  "00": ["Usage Bubbles", "dashboard"],
  "01": ["Settings", "settings"],
  "02": ["App history", "history"],
  "03": ["Custom limits", "limits"],
  "04": ["Usage dial", "detail"],
  "05": ["New icon", "icon"],
  "06": ["Busiest hours", "hours"],
  "08": ["Themes", "themes"],
  "09": ["Onboarding", "welcome"],
  "10": ["Usage patterns", "patterns"],
  "11": ["Breaks", "breaks"],
  "12": ["Daily check-in", "mood"],
  "13": ["Reminders", "reminders"],
  "14": ["Reports", "reports"],
  "15": ["Focus Journey", "journey"],
  "16": ["Journey tiles", "journey"],
  "17": ["Latest build", "dashboard"]
};
window.FT_FEATURES = [
  ["journey", "Focus Journey", {"15":"journey", "16":"journey", "17":"journey"}],
  ["mood", "Daily check-in", {"12":"checkin-initial", "17":"checkin-initial"}],
  ["block", "Block screen", {"17":"block-screen"}],
  ["breaks", "Breaks", {"11":"@midnight-break", "12":"take-a-break-settings"}],
  ["themes", "Themes", {"08":"theme-peach-rose-home"}],
  ["welcome", "Onboarding", {"09":"onboarding-1", "17":"onboarding-1"}],
  ["patterns", "Usage patterns", {"10":"screen-time-patterns-yesterday", "13":"timeline-app-highlight"}],
  ["cards", "Usage cards", {"10":"home-yesterday-list"}],
  ["reflection", "Weekly reflection", {"11":"weekly-reflection-1"}],
  ["reminders", "Reminders", {"13":"reminders-settings"}],
  ["range", "Custom range", {"15":"reports-custom-range"}],
  ["swipe", "Quick block", {"12":"swipe-after", "17":"swipe-after"}],
  ["preferred", "Preferred usage", {"08":"preferred-usage-time"}],
  ["schedule", "Schedule", {"04":"@midnight-restriction-schedule"}],
  ["limits", "Custom limits", {"03":"restriction-setup", "04":"restriction-setup"}],
  ["hours", "Busiest hours", {"06":"busiest-hours-bars"}],
  ["history", "App history", {"02":"app-detail-2"}],
  ["settings", "Settings", {"01":"settings-2", "05":"settings"}],
  ["icon", "New icon", {"05":"launcher-icon"}]
];
