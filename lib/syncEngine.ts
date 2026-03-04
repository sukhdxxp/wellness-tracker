import { StorageData, MeasurementEntry } from '@/types';
import * as local from './storage';
import * as remote from './supabaseStorage';

export async function syncOnLogin(userId: string): Promise<void> {
  const [localData, remoteData, localConfig, remoteConfig] = await Promise.all([
    local.loadAll(),
    remote.fetchAllRemoteData(userId),
    local.loadConfig(),
    remote.fetchConfig(userId),
  ]);

  // Merge: remote wins for same-key conflicts, local-only entries preserved
  const merged: StorageData = {
    days: { ...localData.days, ...remoteData.days },
    audhd: { ...localData.audhd, ...remoteData.audhd },
    meas: mergeMeasurements(localData.meas, remoteData.meas),
    gym: { ...localData.gym, ...remoteData.gym },
  };

  // Save merged data locally
  await local.saveAll(merged);

  // Push local-only entries to remote
  const localOnlyDays = Object.keys(localData.days).filter(k => !remoteData.days[k]);
  const localOnlyAudhd = Object.keys(localData.audhd).filter(k => !remoteData.audhd[k]);
  const localOnlyGym = Object.keys(localData.gym).filter(k => !remoteData.gym[k]);

  const remoteMeasDates = new Set(remoteData.meas.map(m => m.date));
  const localOnlyMeas = localData.meas.filter(m => !remoteMeasDates.has(m.date));

  const pushPromises: Promise<void>[] = [];
  localOnlyDays.forEach(k => pushPromises.push(remote.upsertDay(userId, k, localData.days[k])));
  localOnlyAudhd.forEach(k => pushPromises.push(remote.upsertAuDHD(userId, k, localData.audhd[k])));
  localOnlyGym.forEach(k => pushPromises.push(remote.upsertGymSession(userId, k, localData.gym[k])));
  localOnlyMeas.forEach(m => pushPromises.push(remote.upsertMeasurement(userId, m)));

  await Promise.allSettled(pushPromises);

  // Config: remote wins if exists, otherwise push local
  if (remoteConfig) {
    await local.saveConfig(remoteConfig);
  } else {
    await remote.upsertConfig(userId, localConfig);
  }
}

function mergeMeasurements(localMeas: MeasurementEntry[], remoteMeas: MeasurementEntry[]): MeasurementEntry[] {
  const byDate = new Map<string, MeasurementEntry>();
  localMeas.forEach(m => byDate.set(m.date, m));
  remoteMeas.forEach(m => byDate.set(m.date, m)); // remote wins
  return Array.from(byDate.values()).sort((a, b) => a.ts - b.ts);
}
