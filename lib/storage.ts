import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageData, AppConfig, DayEntry, AuDHDEntry, MeasurementEntry, GymSession, STORAGE_KEY, CONFIG_KEY } from '@/types';
import { DEFAULT_CONFIG } from '@/config/defaults';
import * as remote from './supabaseStorage';

const EMPTY_DATA: StorageData = { days: {}, audhd: {}, meas: [], gym: {} };

// Auth state bridge — set by AuthProvider, avoids React dependency here
let _userId: string | null = null;
export function setCurrentUserId(id: string | null) { _userId = id; }
export function getCurrentUserId(): string | null { return _userId; }

export async function loadAll(): Promise<StorageData> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return { ...EMPTY_DATA };
  return JSON.parse(raw);
}

export async function saveAll(data: StorageData): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export async function loadDay(dateKey: string): Promise<DayEntry | null> {
  const data = await loadAll();
  return data.days[dateKey] || null;
}

export async function saveDay(dateKey: string, entry: DayEntry): Promise<void> {
  const data = await loadAll();
  data.days[dateKey] = entry;
  await saveAll(data);
  if (_userId) remote.upsertDay(_userId, dateKey, entry).catch(console.error);
}

export async function loadAuDHD(dateKey: string): Promise<AuDHDEntry | null> {
  const data = await loadAll();
  return data.audhd[dateKey] || null;
}

export async function saveAuDHD(dateKey: string, entry: AuDHDEntry): Promise<void> {
  const data = await loadAll();
  data.audhd[dateKey] = entry;
  await saveAll(data);
  if (_userId) remote.upsertAuDHD(_userId, dateKey, entry).catch(console.error);
}

export async function loadMeasurements(): Promise<MeasurementEntry[]> {
  const data = await loadAll();
  return Array.isArray(data.meas) ? data.meas : [];
}

export async function saveMeasurement(entry: MeasurementEntry): Promise<void> {
  const data = await loadAll();
  if (!Array.isArray(data.meas)) data.meas = [];
  data.meas = data.meas.filter(m => m.date !== entry.date);
  data.meas.push(entry);
  data.meas.sort((a, b) => a.ts - b.ts);
  await saveAll(data);
  if (_userId) remote.upsertMeasurement(_userId, entry).catch(console.error);
}

export async function loadGymSession(dateKey: string): Promise<GymSession | null> {
  const data = await loadAll();
  return data.gym[dateKey] || null;
}

export async function saveGymSession(dateKey: string, session: GymSession): Promise<void> {
  const data = await loadAll();
  data.gym[dateKey] = session;
  await saveAll(data);
  if (_userId) remote.upsertGymSession(_userId, dateKey, session).catch(console.error);
}

// Config management
export async function loadConfig(): Promise<AppConfig> {
  const raw = await AsyncStorage.getItem(CONFIG_KEY);
  if (!raw) return { ...DEFAULT_CONFIG };
  const parsed = JSON.parse(raw);
  // Deep-merge so new fields (e.g. targetBodyFat) get defaults for existing users
  const merged = {
    ...DEFAULT_CONFIG,
    ...parsed,
    bodyBaseline: { ...DEFAULT_CONFIG.bodyBaseline, ...(parsed.bodyBaseline || {}) },
  };
  // Migrate AuDHD icon names to latest Lucide icon keys from defaults
  if (merged.audhdSymptoms && DEFAULT_CONFIG.audhdSymptoms) {
    merged.audhdSymptoms = merged.audhdSymptoms.map((s: any) => {
      const defaultDef = DEFAULT_CONFIG.audhdSymptoms.find(d => d.key === s.key);
      return defaultDef ? { ...s, icon: defaultDef.icon } : s;
    });
  }
  return merged;
}

export async function saveConfig(config: AppConfig): Promise<void> {
  await AsyncStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  if (_userId) remote.upsertConfig(_userId, config).catch(console.error);
}

// Onboarding flag — per-device, not synced to Supabase
const ONBOARDED_KEY = 'wt_onboarded';

export async function isOnboarded(): Promise<boolean> {
  const val = await AsyncStorage.getItem(ONBOARDED_KEY);
  return val === 'true';
}

export async function setOnboarded(): Promise<void> {
  await AsyncStorage.setItem(ONBOARDED_KEY, 'true');
}
