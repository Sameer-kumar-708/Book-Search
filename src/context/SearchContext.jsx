import { createContext, useContext } from 'react';
import { useBooks } from '../hooks/useBooks';
import { INITIAL_SEARCH_QUERY } from '../utils/constants';

const SearchContext = createContext(null);

export const SearchProvider = ({ children }) => {
  const searchState = useBooks(INITIAL_SEARCH_QUERY);

  return (
    <SearchContext.Provider value={searchState}>
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
};
