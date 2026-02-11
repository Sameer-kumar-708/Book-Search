import axios from 'axios';

const API_BASE = 'https://www.googleapis.com/books/v1/volumes';
const MAX_RESULTS = 20;

/**
 * Fetches books from Google Books API with search query and filters
 * @param {Object} params - Search parameters
 * @param {string} params.query - Search query
 * @param {number} params.startIndex - Pagination offset
 * @param {string} [params.category] - Filter by category (subject)
 * @param {string} [params.orderBy] - 'newest' or 'relevance'
 * @returns {Promise<{items: Array, totalItems: number}>}
 */
export const searchBooks = async ({ query, startIndex = 0, category, orderBy = 'relevance' }) => {
  let searchQuery = query?.trim() || 'books';
  if (category) {
    searchQuery = searchQuery === 'books' ? `subject:${category}` : `subject:${category} ${searchQuery}`;
  }

  const params = {
    q: searchQuery,
    startIndex,
    maxResults: MAX_RESULTS,
    orderBy: orderBy === 'newest' ? 'newest' : 'relevance',
    printType: 'books',
    key: import.meta.env.VITE_GOOGLE_BOOKS_API_KEY || '',
  };

  const { data } = await axios.get(API_BASE, { params });

  return {
    items: data.items || [],
    totalItems: data.totalItems || 0,
  };
};

/**
 * Fetches single book details by ID
 * @param {string} bookId - Google Books volume ID
 * @returns {Promise<Object>}
 */
export const getBookById = async (bookId) => {
  const { data } = await axios.get(`${API_BASE}/${bookId}`);
  return data;
};
