import { useState, useEffect, useCallback, useRef } from 'react';
import { DayEntry, StorageData } from '@/types';
import * as storage from '@/lib/storage';
import { todayKey } from '@/lib/dateUtils';
import { calculateStreak } from '@/lib/streakCalculator';

function createEmptyDay(): DayEntry {
  return {
    saved: false,
    win: null,
    pain: 5,
    mood: 5,
    energy: 5,
    sleep: 5,
    routineDone: [],
    suppsDone: [],
    cravings: [],
    mealsDone: [],
    proteinDone: [],
    sugar: 'None',
    cravNotes: '',
    foodNotes: '',
    done1: '',
    done2: '',
    done3: '',
    notes: '',
    ts: Date.now(),
  };
}

function snapshotKey(day: DayEntry): string {
  const { ts, ...rest } = day;
  return JSON.stringify(rest);
}

export function useToday(dateKey?: string) {
  const [day, setDay] = useState<DayEntry>(createEmptyDay());
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const savedRef = useRef<string>(snapshotKey(createEmptyDay()));
  const key = dateKey || todayKey();
  const isToday = key === todayKey();

  const reload = useCallback(async () => {
    setLoading(true);
    const [existing, allData] = await Promise.all([storage.loadDay(key), storage.loadAll()]);
    const loaded = existing || createEmptyDay();
    setDay(loaded);
    savedRef.current = snapshotKey(loaded);
    setStreak(calculateStreak(allData));
    setLoading(false);
  }, [key]);

  useEffect(() => { reload(); }, [reload]);

  const save = useCallback(async () => {
    if (!isToday) return;
    const entry = { ...day, saved: true, ts: Date.now() };
    setDay(entry);
    savedRef.current = snapshotKey(entry);
    await storage.saveDay(key, entry);
    const allData = await storage.loadAll();
    setStreak(calculateStreak(allData));
  }, [day, key, isToday]);

  const dirty = isToday && snapshotKey(day) !== savedRef.current;

  const setWin = useCallback((win: DayEntry['win']) => {
    setDay(prev => ({ ...prev, win }));
  }, []);

  const toggleRoutine = useCallback((index: number) => {
    setDay(prev => {
      const done = prev.routineDone.includes(index)
        ? prev.routineDone.filter(i => i !== index)
        : [...prev.routineDone, index];
      return { ...prev, routineDone: done };
    });
  }, []);

  const toggleSupplement = useCallback((name: string) => {
    setDay(prev => {
      const done = prev.suppsDone.includes(name)
        ? prev.suppsDone.filter(n => n !== name)
        : [...prev.suppsDone, name];
      return { ...prev, suppsDone: done };
    });
  }, []);

  const setSlider = useCallback((field: 'pain' | 'mood' | 'energy' | 'sleep', value: number) => {
    setDay(prev => ({ ...prev, [field]: value }));
  }, []);

  const toggleCraving = useCallback((label: string) => {
    setDay(prev => {
      const list = prev.cravings.includes(label)
        ? prev.cravings.filter(c => c !== label)
        : [...prev.cravings, label];
      return { ...prev, cravings: list };
    });
  }, []);

  const toggleMeal = useCallback((label: string) => {
    setDay(prev => {
      const list = prev.mealsDone.includes(label)
        ? prev.mealsDone.filter(m => m !== label)
        : [...prev.mealsDone, label];
      return { ...prev, mealsDone: list };
    });
  }, []);

  const toggleProtein = useCallback((index: number) => {
    setDay(prev => {
      const done = prev.proteinDone.includes(index)
        ? prev.proteinDone.filter(i => i !== index)
        : [...prev.proteinDone, index];
      return { ...prev, proteinDone: done };
    });
  }, []);

  const setSugar = useCallback((sugar: DayEntry['sugar']) => {
    setDay(prev => ({ ...prev, sugar }));
  }, []);

  const setTextField = useCallback((field: 'cravNotes' | 'foodNotes' | 'done1' | 'done2' | 'done3' | 'notes', value: string) => {
    setDay(prev => ({ ...prev, [field]: value }));
  }, []);

  return {
    day, streak, loading, dirty, isToday, save, reload,
    setWin, toggleRoutine, toggleSupplement, setSlider,
    toggleCraving, toggleMeal, toggleProtein, setSugar, setTextField,
  };
}
