import { useState, useEffect, useCallback } from 'react';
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

export function useToday() {
  const [day, setDay] = useState<DayEntry>(createEmptyDay());
  const [streak, setStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const key = todayKey();

  useEffect(() => {
    Promise.all([storage.loadDay(key), storage.loadAll()]).then(([existing, allData]) => {
      if (existing) setDay(existing);
      setStreak(calculateStreak(allData));
      setLoading(false);
    });
  }, [key]);

  const save = useCallback(async () => {
    const entry = { ...day, saved: true, ts: Date.now() };
    setDay(entry);
    await storage.saveDay(key, entry);
    const allData = await storage.loadAll();
    setStreak(calculateStreak(allData));
  }, [day, key]);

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
    day, streak, loading, save,
    setWin, toggleRoutine, toggleSupplement, setSlider,
    toggleCraving, toggleMeal, toggleProtein, setSugar, setTextField,
  };
}
