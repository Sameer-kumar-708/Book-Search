import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getBookById } from '../services/api';
import { normalizeBook } from '../utils/helpers';
import { useBookmarks } from '../context/BookmarkContext';
import { useToast } from '../context/ToastContext';

const StarRating = ({ rating }) => {
  const stars = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i <= stars ? 'text-amber-400' : 'text-slate-300 dark:text-slate-600'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
};

export const BookDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imgError, setImgError] = useState(false);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { showToast } = useToast();

  useEffect(() => {
    setImgError(false);
  }, [id]);

  useEffect(() => {
    const fetch = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const data = await getBookById(id);
        setBook(normalizeBook(data));
      } catch (err) {
        setError(err.message || 'Failed to load book');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleBookmark = () => {
    if (!book) return;
    toggleBookmark(book);
    showToast(
      isBookmarked(book.id) ? 'Removed from bookmarks' : 'Added to bookmarks',
      isBookmarked(book.id) ? 'info' : 'success'
    );
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto animate-pulse">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-48 h-72 bg-slate-200 dark:bg-slate-800 rounded-xl shrink-0" />
          <div className="flex-1 space-y-4">
            <div className="h-10 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
            <div className="h-5 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
            <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="max-w-4xl mx-auto text-center py-16">
        <p className="text-red-600 dark:text-red-400 font-medium">{error || 'Book not found'}</p>
        <Link
          to="/"
          className="mt-4 inline-block text-amber-600 dark:text-amber-400 hover:underline"
        >
          ← Back to Search
        </Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(book.id);

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <article className="flex flex-col md:flex-row gap-8">
        <div className="shrink-0">
          <div className="w-full max-w-[200px] aspect-[2/3] rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-lg">
            {book.thumbnail && !imgError ? (
              <img
                src={book.thumbnail}
                alt={book.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400">
                <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-white">
            {book.title}
          </h1>
          <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
            {book.authors?.join(', ') || 'Unknown Author'}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 items-center">
            {book.rating > 0 && (
              <div className="flex items-center gap-2">
                <StarRating rating={book.rating} />
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {book.rating} ({book.ratingsCount} ratings)
                </span>
              </div>
            )}
            <button
              onClick={handleBookmark}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                bookmarked
                  ? 'bg-amber-500 text-white hover:bg-amber-600'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
              }`}
            >
              {bookmarked ? (
                <>
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
                  </svg>
                  Bookmarked
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  Bookmark
                </>
              )}
            </button>
          </div>

          <dl className="mt-6 space-y-2 text-sm">
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Publisher</dt>
              <dd className="text-slate-900 dark:text-white font-medium">{book.publisher}</dd>
            </div>
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Published</dt>
              <dd className="text-slate-900 dark:text-white font-medium">{book.publishedDate}</dd>
            </div>
            {book.categories?.length > 0 && (
              <div>
                <dt className="text-slate-500 dark:text-slate-400">Categories</dt>
                <dd className="flex flex-wrap gap-2 mt-1">
                  {book.categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-2 py-1 rounded-md bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 text-xs font-medium"
                    >
                      {cat}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>

          <div className="mt-8">
            <h2 className="font-display font-semibold text-lg text-slate-900 dark:text-white mb-2">
              Description
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
              {book.description}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};
