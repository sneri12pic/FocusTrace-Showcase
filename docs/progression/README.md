# Product evolution timeline

An interactive timeline of FocusTrace builds, served by GitHub Pages at
<https://sneri12pic.github.io/FocusTrace-Showcase/progression/>.

It is a static page with no build step and no dependencies:

| File | Purpose |
|---|---|
| `index.html` | Page structure and static text |
| `progression.css` | Styles (Midnight palette in dark mode, Paper in light mode) |
| `progression.js` | Renders Explore the evolution, the timeline, the feature showcases and the lightbox |
| `milestones.js` | All milestone data. This is the only file to edit when adding a build |
| `img/full/` | Screenshots at 720 × 1600, WebP, used by the compare view and the lightbox |
| `img/thumb/` | The same screenshots at 360 × 800, WebP, used by `srcset` on small phones |
| `img/art/` | The peeking hippo illustration from the app, one per theme |

## Adding a milestone

1. **Capture the screenshots** on the same setup as the existing ones, so builds
   stay comparable: the `FocusTrace_Test_API34` emulator (1080 × 2400), a fresh
   install, the synthetic seed database (kept outside this repository), the default Midnight theme, and the
   dashboard set to the seeded day. Never use a real device's usage data.
2. **Pick a two-digit id** that sorts after the last one, such as `18`.
3. **Convert each screenshot** to two WebP files named `<id>-<screen>.webp`,
   one 720 px wide in `img/full/` and one 360 px wide in `img/thumb/`:

   ```sh
   cwebp -q 84 -resize 720 0 home-yesterday.png -o img/full/18-home-yesterday.webp
   cwebp -q 80 -resize 360 0 home-yesterday.png -o img/thumb/18-home-yesterday.webp
   ```

4. **Add an entry** to the end of `FT_MILESTONES` in `milestones.js`:

   ```js
   {
     id: "18",
     date: "2027-01-20",            // ISO date the build was made
     build: "dev 150",
     source: "saved APK",           // or "rebuilt from commit abc1234"
     prs: "#160, #161",             // optional
     tag: "Short label",            // optional
     title: "One line about what this build is",
     summary: "One or two short sentences. Always visible.",
     details: {                      // optional, shown under "Behind the change"
       problem: "What wasn't working.",
       change: "What changed.",
       why: "Why this approach.",
       note: "Anything that could not be captured."   // any key can be left out
     },
     major: false,                   // true gives it a large layout of its own
     layout: "spotlight",            // for major ones: spotlight, wide, themes, tabs
     screens: STD,                   // the compared screens; use your own object
                                     // and leave a key out if the build lacks it
     extras: [                       // new screens in this build, shown in the timeline
       { file: "new-screen", caption: "What the screenshot shows" }
     ]
   }
   ```

5. **Move the `Latest` tag** from the previous milestone to the new one.
6. **Check it locally**: run `python3 -m http.server` in `docs/`, open
   <http://localhost:8000/progression/> and step through the new build on every
   screen tab and in the lightbox.

The build list, the Before and After defaults (first and last build) and the
lightbox all follow the data, so nothing else needs changing. Keep minor builds
compact (`major: false`): the page reads best when only the turning points get a
large layout. To compare a new kind
of screen across builds, add it to `FT_SCREENS` and give each milestone that has
it a matching key in `screens`.

## Feature showcases

Milestone `12` carries a `checkin` object that drives the Daily Check-in mood
selector and the swipe-to-block demo. Those screenshots (`12-checkin-*`,
`12-swipe-*`) were captured later with dev 139 in the Peach Rose theme, as the
page's methodology note says. Keep any future showcase labelled the same way:
never present a later capture as a historical one.

## Writing guidelines

- Visual first: one or two short sentences per milestone, everything else in
  `details`.

- Only state what the development history or the engineering case studies
  support. No invented metrics, user feedback or research findings.
- Keep pull request numbers as plain text: the source repository is private.
- Check every new screenshot for personal information before committing it.

## Explorer data

Add a short rail label and destination in FT_TOUR for each new milestone.
Use FT_FEATURES for screens with partial coverage, keyed by the historical
milestone ID. Unavailable shots remain empty. Arrows skip gaps. A variant
in progression.js can add choices for an individual screen.

The latest Today image lives under 12-checkin-dashboard because the original
demo was filed with the check-in milestone. Its actual build is dev 139.
Use the same verified capture in the README, OG metadata and latest card.
The seven PNGs in img/examples are unchanged copies of assets/screenshots
files (theme-folder plus basename), packaged inside the Pages root for
offline use. Their builds are unknown. Keep those labels when refreshing.
