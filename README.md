# Podcast Discovery App (DJS04)

Hey there! This is my submission for the DJS04 React Podcast App challenge

I put a huge focus on clean architecture, breaking out my logic so the main component doesn't turn into a massive wall of code.

---

## What it Does

* **Live Search:** You can type any part of a show's title, and the grid updates instantly. It ignores uppercase/lowercase mismatches so it feels completely natural.
* **Genre Filtering:** A clean category selector to sort shows by genre. It translates raw numeric IDs from the database directly into readable names (like "Investigative Journalism") using a centralized lookup table.
* **Sorting Flags:** You can sort everything alphabetically (A-Z or Z-A) or flip it chronologically to see the newest updated shows first based on their release timestamps.
* **Smart Pagination:** Shows are divided into groups of **15 items per page** (which arranges into a perfect, clean grid of 3 rows by 5 columns on big desktop screens). If you change your search or filter settings, the app automatically kicks you back to Page 1 so you don't get trapped on an empty page.

---

## How I Modularized the Code

Instead of stuffing everything inside `App.jsx`, I broke the app down into separate, logical files to make it scalable and easy to read:

### 🧩 Components (`src/components/`)
* `ControlsPanel.jsx` — Handles the layout and state changes for the search bar, genre filter selector, and sorting dropdown.
* `Pagination.jsx` — Manages the page numbers, rendering the previous/next buttons, and turning them off when you hit the edges.
* `PodcastCard.jsx` — A lightweight, reusable card design for displaying a show's cover art, title, and last updated timestamp.
* `LoadingState.jsx` / `ErrorState.jsx` — Quick, drop-in indicators that keep the user informed while data is fetching or if an API connection drops.

### ⚙️ Utilities (`src/utils/`)
* `podcastHelpers.js` — This contains a pure, isolated JavaScript function (`filterAndSortPodcasts`) that handles all the heavy lifting for searching, sorting, and filtering. Moving this out of React's render loop makes the app faster and incredibly easy to write unit tests for.
* `formatter.js` — Takes care of cleanly parsing raw ISO date strings into readable text (e.g., "Updated October 24, 2022") and houses the dictionary used for category name mapping.
