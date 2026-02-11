/**
 * Debounce function - delays execution until after wait milliseconds of inactivity
 * @param {Function} fn - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function}
 */
export const debounce = (fn, wait) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), wait);
  };
};

/**
 * Convert HTTP image URLs to HTTPS to avoid mixed-content blocking
 * @param {string} url - Image URL
 * @returns {string|null}
 */
export const ensureHttpsImage = (url) => {
  if (!url || typeof url !== 'string') return null;
  return url.replace(/^http:\/\//i, 'https://');
};

/**
 * Normalize book data from API response
 * @param {Object} item - Raw API item
 * @returns {Object}
 */
export const normalizeBook = (item) => {
  if (!item) return null;

  const { id, volumeInfo } = item;
  const { title, authors, imageLinks, description, publisher, publishedDate, categories, averageRating, ratingsCount } = volumeInfo || {};

  const rawThumbnail = imageLinks?.thumbnail || imageLinks?.smallThumbnail || null;

  return {
    id,
    title: title || 'Unknown Title',
    authors: authors || ['Unknown Author'],
    thumbnail: ensureHttpsImage(rawThumbnail),
    description: description || 'No description available.',
    publisher: publisher || 'Unknown',
    publishedDate: publishedDate || 'Unknown',
    categories: categories || [],
    rating: averageRating || 0,
    ratingsCount: ratingsCount || 0,
  };
};

/**
 * Get unique categories from array of books
 * @param {Array} books - Array of normalized books
 * @returns {Array<string>}
 */
export const getUniqueCategories = (books) => {
  const categorySet = new Set();
  books.forEach((book) => {
    book.categories?.forEach((cat) => categorySet.add(cat));
  });
  return Array.from(categorySet).sort();
};
