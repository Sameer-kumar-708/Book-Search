import { useSearch } from '../context/SearchContext';
import { useInfiniteScroll } from '../hooks/useInfiniteScroll';
import { SearchBar } from '../components/SearchBar';
import { BookCard } from '../components/BookCard';
import { BookCardSkeleton } from '../components/BookCardSkeleton';
import { BOOK_CATEGORIES } from '../utils/constants';

export const SearchPage = () => {
  const {
    query,
    setQuery,
    books,
    loading,
    error,
    hasMore,
    totalItems,
    loadMore,
    category,
    orderBy,
    setFilters,
  } = useSearch();

  const sentinelRef = useInfiniteScroll(loadMore, { hasMore, loading });

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-white">
          Discover Books
        </h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          Search millions of books from Google Books
        </p>
      </header>

      <SearchBar value={query} onChange={setQuery} placeholder="Search by title, author, or subject..." />

      <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
        <div className="flex-1 min-w-[180px]">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setFilters(e.target.value, undefined)}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">All categories</option>
            {BOOK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="flex-1 min-w-[180px]">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Sort by
          </label>
          <select
            value={orderBy}
            onChange={(e) => setFilters(undefined, e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="relevance">Relevance</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      {totalItems > 0 && (
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {totalItems.toLocaleString()} result{totalItems !== 1 ? 's' : ''} found
        </p>
      )}

      {error && (
        <div
          className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300"
          role="alert"
        >
          <p className="font-medium">Error loading books</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
        {loading &&
          Array.from({ length: 12 }).map((_, i) => <BookCardSkeleton key={`skeleton-${i}`} />)}
      </div>

      <div ref={sentinelRef} className="h-4" aria-hidden />

      {!loading && !error && books.length === 0 && query && (
        <div className="text-center py-16">
          <p className="text-slate-600 dark:text-slate-400">No books found for "{query}"</p>
          <p className="text-sm text-slate-500 dark:text-slate-500 mt-1">
            Try a different search term or category
          </p>
        </div>
      )}

      {!query && (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">
          Start typing to search books
        </div>
      )}
    </div>
  );
};
