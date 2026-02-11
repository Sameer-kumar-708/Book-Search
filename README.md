# BookSearch - React Book Search Application

A modern, scalable React.js book search application built with Vite and Tailwind CSS. Search millions of books using the Google Books API with real-time search, filters, bookmarks, and a fully responsive UI.

## Features

- **Search** - Real-time search with debounce (400ms)
- **Filters** - Filter by category, sort by relevance or newest
- **Infinite scroll** - Load more books as you scroll
- **Book details** - Full details page with description, rating, publisher, date, categories
- **Bookmarks** - Add/remove favorites, persisted in localStorage
- **Dark mode** - Toggle with system preference support
- **Responsive** - Mobile, tablet, and desktop layouts
- **Toast notifications** - Feedback for bookmark actions
- **Skeleton loaders** - Smooth loading states

## Tech Stack

- React 19 + Vite 7
- Tailwind CSS 3
- React Router DOM
- Axios
- Context API (bookmarks, theme, toast)

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # React Context (Bookmark, Theme, Toast)
├── hooks/          # Custom hooks (useBooks, useInfiniteScroll)
├── pages/          # Route pages
├── services/       # API layer
└── utils/          # Helpers, constants
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Optional: Google Books API Key

The app works without an API key (with rate limits). For higher quotas, create a key at [Google Cloud Console](https://console.cloud.google.com/apis/credentials) and add:

```env
VITE_GOOGLE_BOOKS_API_KEY=your_api_key
```

## License

MIT
