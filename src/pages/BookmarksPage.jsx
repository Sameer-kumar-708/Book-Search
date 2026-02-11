import { Link } from 'react-router-dom';
import { useBookmarks } from '../context/BookmarkContext';
import { BookCard } from '../components/BookCard';

export const BookmarksPage = () => {
  const { bookmarks } = useBookmarks();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-white">
          Bookmarks
        </h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          {bookmarks.length === 0
            ? 'Books you bookmark will appear here'
            : `${bookmarks.length} book${bookmarks.length !== 1 ? 's' : ''} saved`}
        </p>
      </header>

      {bookmarks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <svg
            className="w-24 h-24 text-slate-300 dark:text-slate-600 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
            />
          </svg>
          <h2 className="font-display font-semibold text-xl text-slate-700 dark:text-slate-300">
            No bookmarks yet
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400 max-w-sm">
            Search for books and click the bookmark icon to save your favorites.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-white font-medium hover:bg-amber-600 transition-colors"
          >
            Browse Books
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {bookmarks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
};
