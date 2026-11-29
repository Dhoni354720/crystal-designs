import React, { useEffect, useState } from 'react';
import { ShortlistContext } from './ShortlistContext';
import { ShortlistItem } from '../types';

const STORAGE_KEY = 'crystal_designs_shortlist_v1';

export const ShortlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<ShortlistItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues
    }
  }, [items]);

  const isSaved = (id: string) => items.some((item) => item.id === id);

  const toggleItem = (item: ShortlistItem) => {
    setItems((prev) =>
      prev.some((p) => p.id === item.id)
        ? prev.filter((p) => p.id !== item.id)
        : [...prev, item]
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearAll = () => {
    setItems([]);
  };

  return (
    <ShortlistContext.Provider value={{ items, isSaved, toggleItem, removeItem, clearAll }}>
      {children}
    </ShortlistContext.Provider>
  );
};
