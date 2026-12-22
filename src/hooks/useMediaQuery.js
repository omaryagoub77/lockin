import { useMemo, useSyncExternalStore } from 'react';

export default function useMediaQuery(query) {
  const store = useMemo(() => {
    const media = window.matchMedia(query);
    return {
      matches: () => media.matches,
      subscribe(listener) {
        media.addEventListener('change', listener);
        return () => media.removeEventListener('change', listener);
      },
    };
  }, [query]);

  return useSyncExternalStore(store.subscribe, store.matches);
}

export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
