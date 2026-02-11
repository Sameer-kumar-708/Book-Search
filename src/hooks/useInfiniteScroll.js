import { useCallback, useEffect, useRef } from 'react';

/**
 * Custom hook for infinite scroll detection
 * Triggers onLoadMore when user scrolls near bottom of container
 */
export const useInfiniteScroll = (onLoadMore, { hasMore, loading }) => {
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  const handleObserver = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasMore && !loading) {
        onLoadMore();
      }
    },
    [hasMore, loading, onLoadMore]
  );

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    observerRef.current = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: '200px',
      threshold: 0.1,
    });

    observerRef.current.observe(sentinel);
    return () => observerRef.current?.disconnect();
  }, [handleObserver]);

  return sentinelRef;
};
