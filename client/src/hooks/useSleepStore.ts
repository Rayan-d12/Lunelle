import { useState, useEffect, useCallback } from 'react';

export interface SleepEntry {
  id: string;
  date: string; // YYYY-MM-DD
  bedtime: string; // HH:MM
  wakeTime: string; // HH:MM
  durationHours: number;
  quality: number; // 1-5
  notes: string;
}

export interface SleepStore {
  entries: SleepEntry[];
  userName: string;
  sleepGoal: number; // hours
}

const STORAGE_KEY = 'lunelle-sleep-data';
const DEFAULT_STORE: SleepStore = {
  entries: [],
  userName: 'Friend',
  sleepGoal: 8,
};

export function useSleepStore() {
  const [store, setStore] = useState<SleepStore>(DEFAULT_STORE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setStore(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse sleep store:', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage whenever store changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    }
  }, [store, isLoaded]);

  const addEntry = useCallback((entry: Omit<SleepEntry, 'id'>) => {
    const newEntry: SleepEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    setStore((prev) => ({
      ...prev,
      entries: [newEntry, ...prev.entries],
    }));
    return newEntry;
  }, []);

  const updateEntry = useCallback((id: string, updates: Partial<SleepEntry>) => {
    setStore((prev) => ({
      ...prev,
      entries: prev.entries.map((entry) =>
        entry.id === id ? { ...entry, ...updates } : entry
      ),
    }));
  }, []);

  const deleteEntry = useCallback((id: string) => {
    setStore((prev) => ({
      ...prev,
      entries: prev.entries.filter((entry) => entry.id !== id),
    }));
  }, []);

  const setUserName = useCallback((name: string) => {
    setStore((prev) => ({
      ...prev,
      userName: name,
    }));
  }, []);

  const setSleepGoal = useCallback((goal: number) => {
    setStore((prev) => ({
      ...prev,
      sleepGoal: goal,
    }));
  }, []);

  const resetData = useCallback(() => {
    setStore(DEFAULT_STORE);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  // Computed values
  const getLastNightSleep = useCallback(() => {
    if (store.entries.length === 0) return null;
    return store.entries[0];
  }, [store.entries]);

  const getWeeklyAverage = useCallback(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weekEntries = store.entries.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= sevenDaysAgo && entryDate <= now;
    });

    if (weekEntries.length === 0) return 0;
    const total = weekEntries.reduce((sum, entry) => sum + entry.durationHours, 0);
    return Math.round((total / weekEntries.length) * 10) / 10;
  }, [store.entries]);

  const getBestNightThisWeek = useCallback(() => {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    const weekEntries = store.entries.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= sevenDaysAgo && entryDate <= now;
    });

    if (weekEntries.length === 0) return 0;
    return Math.max(...weekEntries.map((entry) => entry.durationHours));
  }, [store.entries]);

  const getStreak = useCallback(() => {
    if (store.entries.length === 0) return 0;
    
    let streak = 0;
    const sortedEntries = [...store.entries].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sortedEntries.length; i++) {
      const entryDate = new Date(sortedEntries[i].date);
      entryDate.setHours(0, 0, 0, 0);

      const expectedDate = new Date(today);
      expectedDate.setDate(expectedDate.getDate() - i);

      if (
        entryDate.getTime() === expectedDate.getTime() &&
        sortedEntries[i].durationHours >= 7
      ) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }, [store.entries]);

  const getSleepScore = useCallback(() => {
    if (store.entries.length === 0) return 0;

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const monthEntries = store.entries.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= thirtyDaysAgo && entryDate <= now;
    });

    if (monthEntries.length === 0) return 0;

    // Score based on hours (0-40 points), consistency (0-30 points), quality (0-30 points)
    const avgHours = monthEntries.reduce((sum, e) => sum + e.durationHours, 0) / monthEntries.length;
    const hoursScore = Math.min(40, (avgHours / store.sleepGoal) * 40);

    const consistency = monthEntries.length; // More entries = more consistent
    const consistencyScore = Math.min(30, (consistency / 30) * 30);

    const avgQuality = monthEntries.reduce((sum, e) => sum + e.quality, 0) / monthEntries.length;
    const qualityScore = (avgQuality / 5) * 30;

    return Math.round(hoursScore + consistencyScore + qualityScore);
  }, [store.entries, store.sleepGoal]);

  const getEntriesForDateRange = useCallback((startDate: Date, endDate: Date) => {
    return store.entries.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= startDate && entryDate <= endDate;
    });
  }, [store.entries]);

  return {
    store,
    isLoaded,
    addEntry,
    updateEntry,
    deleteEntry,
    setUserName,
    setSleepGoal,
    resetData,
    getLastNightSleep,
    getWeeklyAverage,
    getBestNightThisWeek,
    getStreak,
    getSleepScore,
    getEntriesForDateRange,
  };
}
