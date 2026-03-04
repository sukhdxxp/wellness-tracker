import { StorageData, AppConfig } from '@/types';
import * as storage from './storage';
import { todayKey } from './dateUtils';
import { Platform } from 'react-native';

interface BackupFile {
  exported: string;
  data: StorageData & { measurements?: any[] };
  config: AppConfig;
}

export async function exportAll(): Promise<void> {
  const [data, config] = await Promise.all([storage.loadAll(), storage.loadConfig()]);
  const backup: BackupFile = {
    exported: new Date().toISOString(),
    data: { ...data, measurements: data.meas },
    config,
  };
  const json = JSON.stringify(backup, null, 2);
  downloadJSON(json, `wellness-backup-${todayKey()}.json`);
}

export async function importAll(json: string): Promise<void> {
  const incoming = JSON.parse(json) as Partial<BackupFile> & StorageData & { measurements?: any[] };

  // Handle unified format: { data, config }
  if (incoming.data && incoming.config) {
    const d = incoming.data;
    if (d.measurements && !d.meas) d.meas = d.measurements;
    const existing = await storage.loadAll();
    const merged: StorageData = {
      days: { ...existing.days, ...(d.days || {}) },
      audhd: { ...existing.audhd, ...(d.audhd || {}) },
      meas: deduplicateMeas([...existing.meas, ...(d.meas || [])]),
      gym: { ...existing.gym, ...(d.gym || {}) },
    };
    await storage.saveAll(merged);
    await storage.saveConfig(incoming.config as AppConfig);
    return;
  }

  // Legacy: flat data-only format (backwards compatible)
  if (incoming.days || incoming.audhd || incoming.meas || incoming.gym) {
    if (incoming.measurements && !incoming.meas) incoming.meas = incoming.measurements;
    const existing = await storage.loadAll();
    const merged: StorageData = {
      days: { ...existing.days, ...(incoming.days || {}) },
      audhd: { ...existing.audhd, ...(incoming.audhd || {}) },
      meas: deduplicateMeas([...existing.meas, ...(incoming.meas || [])]),
      gym: { ...existing.gym, ...(incoming.gym || {}) },
    };
    await storage.saveAll(merged);
  }
}

function deduplicateMeas(entries: any[]): any[] {
  const byDate = new Map<string, any>();
  for (const e of entries) byDate.set(e.date, e);
  return Array.from(byDate.values()).sort((a, b) => a.ts - b.ts);
}

function downloadJSON(json: string, filename: string): void {
  if (Platform.OS === 'web') {
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

// Web file picker helper
export function pickFile(): Promise<string> {
  return new Promise((resolve, reject) => {
    if (Platform.OS !== 'web') {
      reject(new Error('File picker not implemented for native'));
      return;
    }
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: any) => {
      const file = e.target?.files?.[0];
      if (!file) { reject(new Error('No file selected')); return; }
      const reader = new FileReader();
      reader.onload = (ev) => resolve(ev.target?.result as string);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsText(file);
    };
    input.click();
  });
}
