import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookmarkProvider } from './context/BookmarkContext';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { SearchProvider } from './context/SearchContext';
import { Layout } from './components/Layout';
import { Toast } from './components/Toast';
import { SearchPage } from './pages/SearchPage';
import { BookDetailsPage } from './pages/BookDetailsPage';
import { BookmarksPage } from './pages/BookmarksPage';

function App() {
  return (
    <ThemeProvider>
      <BookmarkProvider>
        <ToastProvider>
          <SearchProvider>
            <BrowserRouter>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<SearchPage />} />
                <Route path="book/:id" element={<BookDetailsPage />} />
                <Route path="bookmarks" element={<BookmarksPage />} />
              </Route>
            </Routes>
            <Toast />
          </BrowserRouter>
          </SearchProvider>
        </ToastProvider>
      </BookmarkProvider>
    </ThemeProvider>
  );
}

export default App;
