# Design decisions: Student Learning Progress & Engagement Dashboard

This document explains how UI and architecture choices support **readability**, **low cognitive load**, **intuitive hierarchy**, and **long-term engagement**.

---

## 1. Information hierarchy and cognitive load

- **Single primary metric first**: The dashboard leads with a compact **progress overview** (sessions and learning-path units). Two numbers and two progress bars answer “How am I doing?” without scanning the whole page.
- **Sessions before topics**: “Completed vs upcoming” appears before “topic-wise breakdown” so learners see **immediate next actions** (upcoming sessions) before diving into subject-level detail. This supports motivation by making the next step obvious.
- **Visual progress ring**: A circular indicator in the sidebar provides an **at-a-glance** sense of overall progress without reading numbers. It reinforces motivation through a clear visual reward and works well when the number of sessions is small or zero (shows “—” or 0/n).

These choices keep the most actionable and motivating information prominent and reduce the need to remember or compare many numbers at once.

---

## 2. Supporting motivation and long-term engagement

- **Empty states**: When there are no completed sessions or no upcoming sessions, the UI shows short, neutral messages (“No completed sessions yet. Start with an upcoming session.”) instead of blank space or errors. This avoids discouragement and nudges toward the next action.
- **Progress bars and ring**: Visible progress (bars and ring) leverage **goal-gradient effects**—people tend to engage more as they get closer to a goal. Showing “X / Y units” and a percentage helps learners see movement over time.
- **Topic colors**: Topics use consistent, distinct colors so learners can quickly associate sessions with subjects. This makes the topic-wise section easier to scan and supports a sense of variety and coverage across subjects.
- **“Mark complete” on upcoming sessions**: Allowing users to mark sessions complete in the UI (with persistence) creates a **sense of agency** and immediate feedback, which supports habit formation and continued use.

No gamification or animation is used; motivation is supported through clarity, clear next steps, and visible progress rather than extra stimuli.

---

## 3. Handling edge cases and inconsistent data

- **Missing or invalid data**: The app treats missing `completedAt`, `durationMinutes`, or invalid dates as optional. Formatting and derivation logic use fallbacks (e.g. “—”, 0, or skipping) so the UI never breaks or shows “undefined”.
- **No completed sessions**: The “Completed” list shows an empty state message; the progress overview shows “0 / N” and 0% where appropriate. The ring shows “—” or “0/N” so the layout stays consistent.
- **Partially completed paths**: Topic-wise progress uses `completedUnits / totalUnits` from the learning path. If a topic has no units, progress is 0% and the bar is empty. Sessions completed per topic are shown as supplementary info (“· X sessions”) so inconsistent unit counts don’t hide activity.
- **Sparse or mixed data**: Some topics may have no sessions; the topic breakdown still lists all topics from the path with 0% and “0 sessions” where applicable. The UI remains predictable and readable.

Derived state (completed/upcoming, topic stats) is centralized in `useDerivedProgress` so all components handle edge cases consistently.

---

## 4. Responsive layout and keyboard navigation

- **Layout**: On large screens, a sticky sidebar shows the visual progress ring; the main content is a single column of sections. On smaller viewports, the grid collapses to one column and the ring moves above the content so nothing is hidden or squashed.
- **Keyboard navigation**: Focusable elements (buttons, links) use visible focus styles (`:focus-visible` and a 2px outline). The main content area is focusable (`tabIndex={-1}`) so programmatic focus can land there. Optional focus trapping within the main area (e.g. Tab from last element wraps to first) keeps keyboard flow predictable.
- **Semantics**: Sections use `<section>`, headings (`h1`, `h2`, `h3`), `aria-labelledby`, and `role="list"` where appropriate. Progress bars use `role="progressbar"` and `aria-valuenow`/`aria-valuemin`/`aria-valuemax`. Empty states use `role="status"`. This supports screen readers and keeps the hierarchy clear.

---

## 5. State and persistence

- **React state + Context**: Global progress state (topics, sessions, learning path, scenario) lives in `ProgressContext`. Components read via `useProgress()` and derived data via `useDerivedProgress()`. No class components; all logic uses hooks.
- **Browser storage**: Only `localStorage` is used to persist the current scenario and data. Keys are namespaced (`student-learning-dashboard`). Persistence runs in a `useEffect` when state changes so the dashboard survives reloads and feels continuous for the learner.
- **Simulated scenarios**: The “Scenario” switcher in the header loads different mock datasets (no completed, partial, mixed) so the same code path is exercised for empty, partial, and inconsistent data. User actions (e.g. marking a session complete) update state and persistence like real usage.

---

## 6. Performance and maintainability

- **No animation libraries**: Transitions are limited to small CSS (e.g. progress bar width, ring stroke). This keeps the bundle small and avoids layout or animation-related jank.
- **Modular components**: The dashboard is split into `ProgressOverview`, `SessionsList`, `TopicBreakdown`, `VisualProgress`, `ProgressBar`, and `ScenarioSwitcher`. Each section can be changed or replaced without touching the others. Shared logic (derived progress, formatting) lives in hooks and utils.
- **Clear data flow**: Data enters via Context and mock data; derivation is in one hook. Components stay presentational where possible, which makes it easier to add real APIs or new scenarios later.

---

## Summary

The design prioritizes **readability** (hierarchy, typography, spacing), **low cognitive load** (one primary metric, clear sections, empty states), and **intuitive flow** (sessions then topics, visible next steps). Motivation and engagement are supported through **visible progress**, **agency** (marking complete, persisted state), and **graceful behavior** with no or inconsistent data, without relying on animations or heavy dependencies.
