# WORKSPACE IDEAS — Center Panel

Five ideas for the "Under Construction" center workspace, ordered by complexity.

---

## 1. Focus Timer (Pomodoro HUD)

A full-screen countdown timer styled as a reactor core. 25-minute work cycles with 5-minute breaks. Visual ring that drains as time passes, color shifts from cyan → amber → red as deadline approaches. Audible tick at the last 10 seconds. Session counter (e.g., "SESSION 3 OF 4"). Click to start/pause/reset. Could auto-surface the highest-priority task from the task list during active focus.

**Why it fits:** Directly complements the task list. Every focus session is tied to a task.

---

## 2. Daily Habit Tracker

A grid of habit tiles for the week (Mon–Sun × habit rows). Each cell is a checkpoint — click to mark complete. Streaks displayed as consecutive lit dots. Habits you define: e.g., exercise, reading, coding, hydration. Weekly completion rate shown as a percentage arc. Data persists in localStorage by week key. Resets automatically each Monday.

**Why it fits:** Pairs with task management — habits are recurring, tasks are one-off. Two modes, one system.

---

## 3. Notes / Scratchpad

A freeform text area that auto-saves every keystroke (localStorage). Markdown-lite rendering: `**bold**`, `# headings`, `- lists`. Multiple named notes accessible via tabs at the top of the workspace. Search bar to find content across all notes. Export to clipboard as plain text. A minimal command palette (`/clear`, `/new`, `/export`) triggered by `/`.

**Why it fits:** The workspace is the right size for a writing surface. No external app needed for quick context captures.

---

## 4. Goal Tracker / OKR Board

Define 3–5 top-level goals and attach key results with numeric targets (e.g., "Read 24 books — 7/24"). Progress rendered as glowing fill bars in the HUD style. Each goal links to related tasks from the task list. Monthly review mode: mark a goal as "on track / at risk / missed" and add a one-line reflection. All data in localStorage.

**Why it fits:** Gives the task list a strategic layer. Tasks become measurable outcomes, not just to-dos.

---

## 5. Mood / Energy Log

A daily check-in panel. Rate energy (1–5) and mood (1–5) at the start of each day. Optional one-line note ("rough morning", "sharp focus today"). A 30-day sparkline chart shows the trend over time. Correlation hints auto-generated: "Your 5-energy days tend to follow nights with no overdue tasks." Lightweight — one entry per day, stored by date key.

**Why it fits:** Closes the feedback loop on productivity. Understanding your own patterns makes the task and finance data more actionable.

---

## Recommendation

**Start with #1 (Focus Timer)** — it's the most immediately useful, visually dramatic in the HUD style, and directly integrates with the existing task list. After that, **#3 (Notes)** fills the most common gap that no other panel covers.
