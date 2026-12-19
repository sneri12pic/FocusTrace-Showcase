# Product evolution timeline

An interactive timeline of FocusTrace builds, served by GitHub Pages at
<https://sneri12pic.github.io/FocusTrace-Showcase/progression/>.

It is a static page with no build step and no dependencies:

| File | Purpose |
|---|---|
| `index.html` | Page structure and static text |
| `progression.css` | Styles (Midnight palette in dark mode, Paper in light mode) |
| `progression.js` | Renders the hero, the compare view, the timeline and the lightbox |
| `milestones.js` | All milestone data. This is the only file to edit when adding a build |
| `img/full/` | Screenshots at 720 × 1600, WebP, used by the compare view and the lightbox |
| `img/thumb/` | The same screenshots at 360 × 800, WebP, used in the timeline strips |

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
     summary: "Two or three sentences on what changed.",
     story: {                        // optional, for significant milestones
       problem: "What wasn't working.",
       change: "What changed.",
       why: "Why this approach."      // any of the three can be left out
     },
     screens: {                      // the compared screens; leave a key out if the build has no such screen
       dashboard: "home-yesterday",
       detail: "app-detail",
       restrictions: "restrictions",
       reports: "reports"
     },
     extras: [                       // new screens in this build, outlined on the page
       { file: "new-screen", caption: "What the screenshot shows" }
     ],
     gap: "Optional note about anything that could not be captured."
   }
   ```

5. **Move the `Latest` tag** from the previous milestone to the new one.
6. **Check it locally**: run `python3 -m http.server` in `docs/`, open
   <http://localhost:8000/progression/> and step through the new build on every
   screen tab and in the lightbox.

The number of builds, the slider range, the date chips and the hero's "latest"
phone all follow the data, so nothing else needs changing. To compare a new kind
of screen across builds, add it to `FT_SCREENS` and give each milestone that has
it a matching key in `screens`.

## Writing guidelines

- Only state what the development history or the engineering case studies
  support. No invented metrics, user feedback or research findings.
- Keep pull request numbers as plain text: the source repository is private.
- Check every new screenshot for personal information before committing it.
