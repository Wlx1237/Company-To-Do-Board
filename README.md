# Vue 3 To‑Do Board (Technical Assessment)

This project is a responsive to‑do list application built with **Vue 3**, **Pinia**, and **Bootstrap 5.2**.  
It implements CRUD for tasks, JSON‑based initial data loading, state persistence, and an always‑visible Company News section.

## Getting started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the printed local URL in your browser (default: `http://localhost:5173`).

## Features

- Three task columns: **To‑Do**, **In Progress**, and **Completed**
- Add, edit, delete tasks; move them between columns
- Timestamps shown in GMT+8 style
- Initial data loaded from `public/data/tasks.json`
- Company news loaded from `public/data/news.json`
- State persisted to `localStorage` so tasks survive page reloads
- Responsive layout for desktop, tablet, and mobile

