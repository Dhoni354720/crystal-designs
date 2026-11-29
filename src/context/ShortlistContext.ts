import { createContext } from 'react';
import { ShortlistItem } from '../types';

export interface ShortlistContextValue {
  items: ShortlistItem[];
  isSaved: (id: string) => boolean;
  toggleItem: (item: ShortlistItem) => void;
  removeItem: (id: string) => void;
  clearAll: () => void;
}

export const ShortlistContext = createContext<ShortlistContextValue | null>(null);
