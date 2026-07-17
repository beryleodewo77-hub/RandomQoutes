# Random Quote Generator

A clean, animated random quote generator built with React, Vite, TypeScript, and Tailwind CSS. Discover inspiring quotes, filter by category, copy to clipboard, and save your favorites — all persisted via Supabase.

## Features

- **Random Quote Display** — Click "New Quote" (or press `Space` / `Enter`) to get a random quote with a smooth fade transition.
- **Copy to Clipboard** — One-click copy of the current quote and author.
- **Favorites** — Save quotes you love. Favorites are stored in Supabase and persist across sessions and reloads.
- **Category Filters** — Filter quotes by category: Motivation, Life, Wisdom, Success, Persistence.
- **No Repeats** — The generator avoids showing the same quote twice in a row.
- **Responsive Design** — Works seamlessly across mobile, tablet, and desktop.

## Tech Stack

- **React 18** — UI library
- **Vite 5** — Build tool and dev server
- **TypeScript** — Type safety
- **Tailwind CSS 3** — Styling
- **Lucide React** — Icons
- **Supabase** — Backend for favorites persistence

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Extract the ZIP or clone the repository.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the URL shown in your terminal (typically `http://localhost:5173`).


## Usage

| Action | How |
| --- | --- |
| New quote | Click "New Quote" or press `Space` / `Enter` |
| Copy quote | Click the copy icon next to the quote |
| Save favorite | Click the heart icon |
| Filter by category | Click a category pill |
| View favorites | Click "Favorites" in the top nav |
| Remove favorite | Click the heart icon on a favorited quote, or the trash icon in Favorites view |

## Build

To create a production build:

```bash
npm run build
```

The output is generated in the `dist/` directory. Preview it with:

```bash
npm run preview
```

