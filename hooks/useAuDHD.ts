import { useState, useEffect, useCallback } from 'react';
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

export function useAuDHD() {
  const [entry, setEntry] = useState<AuDHDEntry>(createEmptyEntry());
  const [loading, setLoading] = useState(true);
  const key = todayKey();

  useEffect(() => {
    storage.loadAuDHD(key).then(existing => {
      if (existing) setEntry(existing);
      setLoading(false);
    });
  }, [key]);

  const save = useCallback(async () => {
    const toSave = { ...entry, ts: Date.now(), date: key };
    setEntry(toSave);
    await storage.saveAuDHD(key, toSave);
  }, [entry, key]);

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

  return { entry, loading, save, toggleHappened, setSeverity, setNote };
}
