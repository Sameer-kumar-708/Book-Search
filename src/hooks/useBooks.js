import { useCallback, useEffect, useRef, useState } from 'react';
import { searchBooks } from '../services/api';
import { debounce, ensureHttpsImage } from '../utils/helpers';
import { DEBOUNCE_DELAY } from '../utils/constants';

/**
 * Custom hook for fetching and managing book search state
 * Handles debounced search, pagination, filters, and loading/error states
 */
export const useBooks = (initialQuery = '') => {
  const [query, setQuery] = useState(initialQuery);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [startIndex, setStartIndex] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [category, setCategory] = useState('');
  const [orderBy, setOrderBy] = useState('relevance');
  const fetchBooksRef = useRef(null);

  const fetchBooks = useCallback(
    async (searchQuery, pageStart = 0, append = false, cat = category, order = orderBy) => {
      if (!searchQuery?.trim()) return;

      setLoading(true);
      setError(null);

      try {
        const { items, totalItems: total } = await searchBooks({
          query: searchQuery.trim(),
          startIndex: pageStart,
          category: cat || undefined,
          orderBy: order,
        });

        const normalized = items.map((item) => {
          const rawThumbnail =
            item.volumeInfo?.imageLinks?.thumbnail ||
            item.volumeInfo?.imageLinks?.smallThumbnail ||
            null;
          return {
            id: item.id,
            title: item.volumeInfo?.title || 'Unknown Title',
            authors: item.volumeInfo?.authors || ['Unknown Author'],
            thumbnail: ensureHttpsImage(rawThumbnail),
          description: item.volumeInfo?.description || 'No description available.',
          publisher: item.volumeInfo?.publisher || 'Unknown',
          publishedDate: item.volumeInfo?.publishedDate || 'Unknown',
          categories: item.volumeInfo?.categories || [],
          rating: item.volumeInfo?.averageRating || 0,
          ratingsCount: item.volumeInfo?.ratingsCount || 0,
        };
        });

        setBooks((prev) => (append ? [...prev, ...normalized] : normalized));
        setTotalItems(total);
        setHasMore(pageStart + normalized.length < total);
        setStartIndex(pageStart + normalized.length);
      } catch (err) {
        setError(err.message || 'Failed to fetch books');
        setBooks([]);
      } finally {
        setLoading(false);
      }
    },
    [category, orderBy]
  );

  fetchBooksRef.current = fetchBooks;

  const debouncedSearchRef = useRef(
    debounce((q, page, append, cat, order) => {
      fetchBooksRef.current?.(q, page, append, cat, order);
    }, DEBOUNCE_DELAY)
  );

  useEffect(() => {
    if (!query?.trim()) {
      setBooks([]);
      setLoading(false);
      setError(null);
      setHasMore(true);
      setStartIndex(0);
      return;
    }
    debouncedSearchRef.current(query, 0, false, category, orderBy);
  }, [query, category, orderBy]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore && query?.trim()) {
      fetchBooks(query, startIndex, true);
    }
  }, [loading, hasMore, query, startIndex, fetchBooks]);

  const search = (q) => {
    setQuery(q);
    setStartIndex(0);
  };

  const setFilters = (nextCategory, nextOrderBy) => {
    if (nextCategory !== undefined) setCategory(nextCategory);
    if (nextOrderBy !== undefined) setOrderBy(nextOrderBy);
  };

  const reset = () => {
    setQuery('');
    setBooks([]);
    setError(null);
    setLoading(false);
    setHasMore(true);
    setStartIndex(0);
    setCategory('');
    setOrderBy('relevance');
  };

  return {
    query,
    setQuery: search,
    books,
    loading,
    error,
    hasMore,
    totalItems,
    loadMore,
    category,
    orderBy,
    setFilters,
    fetchBooks,
    reset,
  };
};
