# Habit Tracker

A calm, frontend-only habit and to-do tracker. Mark daily habits, build streaks, manage to-dos, and review progress — all stored locally in your browser.

## Features

- **Dashboard** — today's habits, stats, weekly report, habit overview
- **Habits** — recurring habits with emoji, categories, calendar, and streaks
- **To-Do** — daily tasks with progress, quick-add suggestions, week overview
- **Analytics** — weekly completion chart, category breakdown, 12-week activity heatmap
- **History** — completion log with filters
- **Settings** — profile name (greetings), theme toggle, clear all data
- **Dark / light mode** — persisted in `localStorage`
- **No backend** — data stays on your device

## Tech stack

| Layer | Tools |
|-------|-------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| State | Zustand + `persist` → `localStorage` |
| Dates | date-fns |
| Icons | Lucide React |

## Project structure

```
src/
├── app/              # Pages (dashboard, habits, todo, analytics, history, settings)
├── components/       # UI, layout, habits, todo, dashboard
├── lib/              # Stats, dates, categories, utilities
├── store/            # Zustand stores
└── types/            # TypeScript types
public/
├── icon.png          # Favicon
├── logo.png          # App logo
└── og.png            # Open Graph image
```

