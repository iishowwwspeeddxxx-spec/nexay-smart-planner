# NEXAY — Student Smart Planner

NEXAY is a study planner for students. It puts classes, deadlines, focus time and study goals
in one calm place. It runs fully in the browser: **there is no login, no signup and no server
by design**. Open the page and every feature works at once.

Built for the IAIB 2026 hackathon.

## The problem

Students juggle a timetable, a list of assignments and a pile of subjects. Deadlines sneak up,
free time is unclear, and study hours are never counted. NEXAY turns all of that into one
screen: what is due, when you can study, and how far you are on each goal.

## Six core features

1. **Task and assignment list** — add, edit, complete and delete tasks. Each task has a due
   date, a subject, a priority and a study-time estimate. An empty title or a bad date shows a
   short inline message.
2. **Weekly timetable** — classes and study blocks for each day of the week. Overlapping times
   on the same day are blocked with a clear message.
3. **Focus timer** — 25 minute focus and 5 minute break presets, plus any custom length from 1
   to 180 minutes. Finished focus rounds are logged into your study stats.
4. **Subject progress and goals** — set a target in hours for each subject and see studied hours
   against it, with a correct percentage and an overall bar.
5. **Smart daily study planner** — pending tasks are spread into free time slots, ordered by
   due date urgency, inside your daily study hour limit. You can preview the plan and save it.
6. **Dashboard** — today at a glance: next tasks, free time left today and the saved plan for
   today.

## Student profile and custom subjects

The **Profile** page saves your name, class or grade, and academic combination. Picking a
combination loads its subjects across the app: PCMB loads Physics, Chemistry, Mathematics,
Biology and English; PCMC loads Physics, Chemistry, Mathematics, Computer Science and English.
Commerce, Arts and a Custom combination are also available.

Subject lists are never hardcoded. Every subject dropdown (deadlines, timetable, focus timer)
has an **+ Add custom subject** choice, and Profile has a quick add field. Empty names and
duplicate names are rejected with a short message. Study hours stay with a subject that keeps
the same name when a combination changes.

## Quiz practice

The **Quiz** page turns revision into a short Duolingo-style round. Pick one of your active
subjects, then pick or type a chapter name. NEXAY checks both fields and shows a short message
when one is missing or a chapter has no questions yet.

Each quiz asks up to five questions, one at a time, with a progress bar and four answer cards.
After **Check Answer** you see if you were right, the right answer and a short explanation. The
Overall Performance card shows your score, the exact accuracy, a status of Mastered, Good
Progress or Needs Revision, and your subject-wise and chapter-wise history. One click on **Add to
Study Planner** puts a revision task for every weak chapter into your deadlines for tomorrow.

A built-in question bank covers Physics, Chemistry, Mathematics, Biology, Computer Science,
English, Accountancy, Business Studies, Economics, History, Political Science and Geography.
Use **+ Add Custom Question** to save your own question, four options, the right answer and an
explanation for any subject and chapter. Custom questions stay on this device.

A finished quiz counts as study for the day, so it keeps your streak alive, and your overall quiz
accuracy appears on the dashboard.

## Three bonus features

- **Study streak** — the number of days in a row with a focus session, a completed task or a
  finished quiz.
- **Achievement badges** — seven simple icons for milestones such as the first task, 10 focus
  sessions or a 7 day streak.
- **Weekly recap** — hours studied, tasks completed, focus sessions and the most studied subject
  for this week, with last week's hours for comparison.

## No login, by design

Every feature is open on first load. The app opens on a full-screen 3D NEXAY intro. Click
**Enter Planner**, press Enter, or scroll down to reach the dashboard. Click the **NEXAY**
wordmark in the sidebar, or use Settings, to play the intro again.

Your data lives in this browser only, in `localStorage` under the key `nexay.planner.v2`. It is
saved on every change and loads again after a reload, on the same device. Nothing is sent
anywhere.

On the first visit the app fills itself with sample data: the five subjects of your combination,
practice tasks, sessions and focus logs that use only those subjects, plus a full timetable. If
saved data is missing or broken, the app falls back to that sample data instead of breaking.

Sample items follow the stream. When you change your combination on the Profile page, the old
sample tasks, sessions and focus logs are removed, and new samples for the new subjects appear.
Tasks you made yourself are kept. A task keeps its subject only while that subject is still in
your list.

To start from a clean slate, open **Settings** (small icon, top right) and use **Reset all data**.
It asks for confirmation first. The same page can load the sample data again.

## Run it locally

You need [Bun](https://bun.sh) (or Node 20+ with npm; the scripts use Vite).

```bash
bun install
bun run dev
```

Then open http://127.0.0.1:5173.

To check the production build:

```bash
bun run build
bun run preview
```

## Deploy to GitHub Pages

The repository includes `.github/workflows/deploy.yml`. On every push to `main` it builds the
static site and publishes it with GitHub Pages.

1. Push the project to a GitHub repository. Use `main` as the branch.
2. On GitHub open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Wait for the "Deploy to GitHub Pages" workflow to finish. The live link is shown there and
   under Settings → Pages.

The base path is set in one place: the `BASE_PATH` variable in `client/vite.config.js`. The
workflow sets it to `/<repo-name>/` automatically. If your repository is a user site named
`<user>.github.io`, set `BASE_PATH: /` in the workflow instead.

## Stack

- React 19 and Vite
- Three.js with React Three Fiber for the 3D NEXAY intro. The letters are built from box
  geometry, so no font file loads at runtime
- Plain CSS design system, local font for the interface, no UI framework
- `localStorage` for all data, no backend

## Design system

Solid flat colours: Forest Green `#132A1E`, Soft Sage `#E8EFEA` and `#C7D6CC`, Hot Pink
`#FF2E7E`, Off-white `#F7FAF8` and deep Charcoal `#0F2117`. No gradients, no pill badges, no
negative letter-spacing.

## Folder layout

```
client/
  index.html
  public/.nojekyll
  vite.config.js          # base path comes from BASE_PATH
  src/
    main.jsx
    App.jsx               # opens straight on the dashboard
    store.js              # localStorage data layer, sample data, stats, planner, quiz results
    quizBank.js           # built-in chapter question bank for every stream subject
    styles.css
    components/Shell.jsx        # sidebar, mobile nav, deadline banner
    components/Ui.jsx           # icons, fields, modal, progress, empty states
    components/SubjectPicker.jsx # subject dropdown with custom subject entry
    intro/Intro.jsx       # full-screen 3D NEXAY intro, shown first
    pages/                # Dashboard, Planner, Timetable, Tasks, Focus, Quiz, Subjects, Profile, Settings
.github/workflows/deploy.yml
```
