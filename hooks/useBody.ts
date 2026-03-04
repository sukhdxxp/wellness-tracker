import { useState, useEffect, useCallback } from 'react';
import { MeasurementEntry } from '@/types';
import * as storage from '@/lib/storage';
import { todayKey } from '@/lib/dateUtils';

function createEmpty(): Partial<MeasurementEntry> {
  return { date: todayKey(), ts: Date.now() };
}

export function useBody() {
  const [current, setCurrent] = useState<Partial<MeasurementEntry>>(createEmpty());
  const [history, setHistory] = useState<MeasurementEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    const all = await storage.loadMeasurements();
    setHistory(all.slice().reverse());
    // If there's an entry for today, load it
    const todayEntry = all.find(m => m.date === todayKey());
    if (todayEntry) setCurrent(todayEntry);
  }, []);

  useEffect(() => {
    loadHistory().then(() => setLoading(false));
  }, [loadHistory]);

  const setField = useCallback((field: keyof MeasurementEntry, value: number | undefined) => {
    setCurrent(prev => ({ ...prev, [field]: value }));
  }, []);

  const save = useCallback(async () => {
    const entry: MeasurementEntry = {
      date: todayKey(),
      ts: Date.now(),
      weight: current.weight,
      bf: current.bf,
      muscle: current.muscle,
      waist: current.waist,
      hip: current.hip,
      chest: current.chest,
      thl: current.thl,
      thr: current.thr,
    };
    await storage.saveMeasurement(entry);
    await loadHistory();
  }, [current, loadHistory]);

  return { current, history, loading, setField, save };
}
