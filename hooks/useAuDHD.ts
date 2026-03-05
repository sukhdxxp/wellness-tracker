import { useState, useEffect, useCallback, useRef } from 'react';
import { AuDHDEntry, AuDHDSymptomKey, AuDHDSymptomEntry } from '@/types';
import * as storage from '@/lib/storage';
import { todayKey } from '@/lib/dateUtils';

const SYMPTOM_KEYS: AuDHDSymptomKey[] = ['sensory', 'rumination', 'rsd', 'exec', 'emotional', 'masking', 'hyperfocus', 'shutdown'];

function createEmptyEntry(): AuDHDEntry {
  const symptoms = {} as Record<AuDHDSymptomKey, AuDHDSymptomEntry>;
  SYMPTOM_KEYS.forEach(key => {
    symptoms[key] = { happened: false, severity: 0, note: '' };
  });
  return { ts: Date.now(), date: todayKey(), symptoms };
}

function snapshotKey(entry: AuDHDEntry): string {
  const { ts, ...rest } = entry;
  return JSON.stringify(rest);
}

export function useAuDHD() {
  const [entry, setEntry] = useState<AuDHDEntry>(createEmptyEntry());
  const [loading, setLoading] = useState(true);
  const savedRef = useRef<string>(snapshotKey(createEmptyEntry()));
  const key = todayKey();

  const reload = useCallback(async () => {
    const existing = await storage.loadAuDHD(key);
    const loaded = existing || createEmptyEntry();
    setEntry(loaded);
    savedRef.current = snapshotKey(loaded);
    setLoading(false);
  }, [key]);

  useEffect(() => { reload(); }, [reload]);

  const save = useCallback(async () => {
    const toSave = { ...entry, ts: Date.now(), date: key };
    setEntry(toSave);
    savedRef.current = snapshotKey(toSave);
    await storage.saveAuDHD(key, toSave);
  }, [entry, key]);

  const dirty = snapshotKey(entry) !== savedRef.current;

  const toggleHappened = useCallback((symptomKey: AuDHDSymptomKey) => {
    setEntry(prev => ({
      ...prev,
      symptoms: {
        ...prev.symptoms,
        [symptomKey]: {
          ...prev.symptoms[symptomKey],
          happened: !prev.symptoms[symptomKey].happened,
          severity: !prev.symptoms[symptomKey].happened ? prev.symptoms[symptomKey].severity || 5 : 0,
        },
      },
    }));
  }, []);

  const setSeverity = useCallback((symptomKey: AuDHDSymptomKey, severity: number) => {
    setEntry(prev => ({
      ...prev,
      symptoms: {
        ...prev.symptoms,
        [symptomKey]: { ...prev.symptoms[symptomKey], severity },
      },
    }));
  }, []);

  const setNote = useCallback((symptomKey: AuDHDSymptomKey, note: string) => {
    setEntry(prev => ({
      ...prev,
      symptoms: {
        ...prev.symptoms,
        [symptomKey]: { ...prev.symptoms[symptomKey], note },
      },
    }));
  }, []);

  return { entry, loading, dirty, save, reload, toggleHappened, setSeverity, setNote };
}
