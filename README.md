# Student Learning Progress & Engagement Dashboard

A React dashboard for visualizing and managing a student’s learning journey. Built with **Vite**, **React 19**, and **hooks** only (no class components).

## Features

- **Progress overview** — Sessions and learning-path units with progress bars
- **Completed vs upcoming sessions** — Clear lists with optional “Mark complete”
- **Topic-wise breakdown** — Per-topic progress and session counts
- **Visual progress** — Circular progress indicator (ring)
- **Local persistence** — Progress and scenario stored in `localStorage`
- **Simulated scenarios** — Switch between “No completed”, “Partial path”, and “Mixed data” to test edge cases
- **Responsive** — Layout adapts to different screen sizes
- **Keyboard-friendly** — Focus styles and logical tab order

## Run locally

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (e.g. `http://localhost:5173`).

**Note:** If your project path contains `&` (e.g. "Student Learning Progress & Engagement Dashboard"), Windows PowerShell may misinterpret it. Run the commands from **Command Prompt** or from the project folder in your IDE’s integrated terminal, or use a path without `&`.

## Build

```bash
npm run build
```

## Design and motivation

See **[DESIGN.md](./DESIGN.md)** for design decisions, including how the UI supports readability, low cognitive load, and long-term engagement, and how edge cases (no sessions, partial paths, inconsistent data) are handled.

## Tech stack

- React 19 (hooks only)
- Vite 7
- No animation or chart libraries; minimal dependencies
