import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'book-search-bookmarks';

const bookmarkReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      if (state.some((b) => b.id === action.payload.id)) return state;
      return [...state, action.payload];
    case 'REMOVE':
      return state.filter((b) => b.id !== action.payload);
    case 'LOAD':
      return action.payload;
    default:
      return state;
  }
};

const BookmarkContext = createContext(null);

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, dispatch] = useReducer(bookmarkReducer, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        dispatch({ type: 'LOAD', payload: Array.isArray(parsed) ? parsed : [] });
      }
    } catch {
      dispatch({ type: 'LOAD', payload: [] });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (book) => dispatch({ type: 'ADD', payload: book });
  const removeBookmark = (id) => dispatch({ type: 'REMOVE', payload: id });
  const isBookmarked = (id) => bookmarks.some((b) => b.id === id);
  const toggleBookmark = (book) =>
    isBookmarked(book.id) ? removeBookmark(book.id) : addBookmark(book);

  const value = {
    bookmarks,
    addBookmark,
    removeBookmark,
    isBookmarked,
    toggleBookmark,
  };

  return (
    <BookmarkContext.Provider value={value}>
      {children}
    </BookmarkContext.Provider>
  );
};

export const useBookmarks = () => {
  const ctx = useContext(BookmarkContext);
  if (!ctx) throw new Error('useBookmarks must be used within BookmarkProvider');
  return ctx;
};
