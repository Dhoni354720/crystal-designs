import { useContext } from 'react';
import { ShortlistContext, ShortlistContextValue } from './ShortlistContext';

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used inside ShortlistProvider');
  }
  return ctx;
}
