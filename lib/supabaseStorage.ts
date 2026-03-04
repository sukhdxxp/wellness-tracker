import { supabase } from './supabase';
import {
  StorageData, DayEntry, AuDHDEntry,
  MeasurementEntry, GymSession, AppConfig,
} from '@/types';

// --- Days ---
export async function upsertDay(userId: string, dateKey: string, entry: DayEntry) {
  const { error } = await supabase
    .from('days')
    .upsert(
      { user_id: userId, date_key: dateKey, data: entry, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,date_key' },
    );
  if (error) console.error('upsertDay:', error);
}

export async function fetchAllDays(userId: string): Promise<Record<string, DayEntry>> {
  const { data, error } = await supabase
    .from('days')
    .select('date_key, data')
    .eq('user_id', userId);
  if (error) { console.error('fetchAllDays:', error); return {}; }
  const result: Record<string, DayEntry> = {};
  data?.forEach(row => { result[row.date_key] = row.data as DayEntry; });
  return result;
}

// --- AuDHD ---
export async function upsertAuDHD(userId: string, dateKey: string, entry: AuDHDEntry) {
  const { error } = await supabase
    .from('audhd')
    .upsert(
      { user_id: userId, date_key: dateKey, data: entry, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,date_key' },
    );
  if (error) console.error('upsertAuDHD:', error);
}

export async function fetchAllAuDHD(userId: string): Promise<Record<string, AuDHDEntry>> {
  const { data, error } = await supabase
    .from('audhd')
    .select('date_key, data')
    .eq('user_id', userId);
  if (error) { console.error('fetchAllAuDHD:', error); return {}; }
  const result: Record<string, AuDHDEntry> = {};
  data?.forEach(row => { result[row.date_key] = row.data as AuDHDEntry; });
  return result;
}

// --- Measurements ---
export async function upsertMeasurement(userId: string, entry: MeasurementEntry) {
  const { error } = await supabase
    .from('measurements')
    .upsert(
      { user_id: userId, date_key: entry.date, data: entry, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,date_key' },
    );
  if (error) console.error('upsertMeasurement:', error);
}

export async function fetchAllMeasurements(userId: string): Promise<MeasurementEntry[]> {
  const { data, error } = await supabase
    .from('measurements')
    .select('data')
    .eq('user_id', userId)
    .order('updated_at', { ascending: true });
  if (error) { console.error('fetchAllMeasurements:', error); return []; }
  return data?.map(row => row.data as MeasurementEntry) ?? [];
}

// --- Gym Sessions ---
export async function upsertGymSession(userId: string, dateKey: string, session: GymSession) {
  const { error } = await supabase
    .from('gym_sessions')
    .upsert(
      { user_id: userId, date_key: dateKey, data: session, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,date_key' },
    );
  if (error) console.error('upsertGymSession:', error);
}

export async function fetchAllGymSessions(userId: string): Promise<Record<string, GymSession>> {
  const { data, error } = await supabase
    .from('gym_sessions')
    .select('date_key, data')
    .eq('user_id', userId);
  if (error) { console.error('fetchAllGymSessions:', error); return {}; }
  const result: Record<string, GymSession> = {};
  data?.forEach(row => { result[row.date_key] = row.data as GymSession; });
  return result;
}

// --- User Config ---
export async function upsertConfig(userId: string, config: AppConfig) {
  const { error } = await supabase
    .from('user_config')
    .upsert(
      { user_id: userId, data: config, updated_at: new Date().toISOString() },
      { onConflict: 'user_id' },
    );
  if (error) console.error('upsertConfig:', error);
}

export async function fetchConfig(userId: string): Promise<AppConfig | null> {
  const { data, error } = await supabase
    .from('user_config')
    .select('data')
    .eq('user_id', userId)
    .single();
  if (error || !data) return null;
  return data.data as AppConfig;
}

// --- Bulk fetch for sync ---
export async function fetchAllRemoteData(userId: string): Promise<StorageData> {
  const [days, audhd, meas, gym] = await Promise.all([
    fetchAllDays(userId),
    fetchAllAuDHD(userId),
    fetchAllMeasurements(userId),
    fetchAllGymSessions(userId),
  ]);
  return { days, audhd, meas, gym };
}
