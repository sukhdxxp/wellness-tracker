import { StorageData, DayEntry, AuDHDEntry, AuDHDSymptomKey } from '@/types';
import { getLastNDays, dateToKey } from './dateUtils';

const SYMPTOM_KEYS: AuDHDSymptomKey[] = ['sensory', 'rumination', 'rsd', 'exec', 'emotional', 'masking', 'hyperfocus', 'shutdown'];

export function getWeekAverages(data: StorageData) {
  const keys = getLastNDays(7);
  const days = keys.map(k => data.days[k]).filter(Boolean);
  if (days.length === 0) return { pain: 0, mood: 0, energy: 0, count: 0 };

  const avg = (field: keyof Pick<DayEntry, 'pain' | 'mood' | 'energy'>) =>
    Math.round((days.reduce((s, d) => s + (d[field] as number), 0) / days.length) * 10) / 10;

  return { pain: avg('pain'), mood: avg('mood'), energy: avg('energy'), count: days.length };
}

export function getWeekChartData(data: StorageData) {
  const keys = getLastNDays(7);
  return keys.map(k => {
    const day = data.days[k];
    const date = new Date(k.split('-').map(Number).reduce((d, v, i) => {
      if (i === 0) d.setFullYear(v);
      if (i === 1) d.setMonth(v - 1);
      if (i === 2) d.setDate(v);
      return d;
    }, new Date()));
    const dayName = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
    return {
      label: dayName,
      pain: day?.pain ?? null,
      mood: day?.mood ?? null,
      energy: day?.energy ?? null,
    };
  });
}

export function getHabitCompletion(data: StorageData) {
  const keys = getLastNDays(7);
  const days = keys.map(k => data.days[k]).filter(d => d?.saved);
  const count = days.length;
  if (count === 0) return { routine: 0, supps: 0, meals: 0, protein: 0 };

  const routine = Math.round(days.reduce((s, d) => s + d.routineDone.length, 0) / (20 * count) * 100);
  const supps = Math.round(days.reduce((s, d) => s + d.suppsDone.length, 0) / (5 * count) * 100);
  const meals = Math.round(days.reduce((s, d) => s + d.mealsDone.length, 0) / (4 * count) * 100);
  const protein = Math.round(days.reduce((s, d) => s + d.proteinDone.length, 0) / (3 * count) * 100);

  return { routine, supps, meals, protein };
}

export function getAuDHDWeeklySnapshot(data: StorageData) {
  const keys = getLastNDays(7);
  const entries = keys.map(k => data.audhd[k]).filter(Boolean);
  const daysLogged = entries.length;

  if (daysLogged === 0) return { daysLogged: 0, mostFrequent: '—', avgSeverity: 0 };

  // Count frequency and total severity
  const counts: Record<string, number> = {};
  let totalSeverity = 0;
  let symptomCount = 0;

  entries.forEach(entry => {
    SYMPTOM_KEYS.forEach(key => {
      const s = entry.symptoms[key];
      if (s?.happened) {
        counts[key] = (counts[key] || 0) + 1;
        totalSeverity += s.severity;
        symptomCount++;
      }
    });
  });

  const mostFrequent = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
  const symptomLabels: Record<string, string> = {
    sensory: 'Sensory', rumination: 'Rumination', rsd: 'RSD', exec: 'Exec Dysfunction',
    emotional: 'Emotional', masking: 'Masking', hyperfocus: 'Hyperfocus', shutdown: 'Shutdown',
  };

  return {
    daysLogged,
    mostFrequent: mostFrequent ? `${symptomLabels[mostFrequent[0]]} (${mostFrequent[1]}d)` : '—',
    avgSeverity: symptomCount > 0 ? Math.round(totalSeverity / symptomCount * 10) / 10 : 0,
  };
}

export function getCorrelationTable(data: StorageData) {
  const keys = getLastNDays(30);
  const results: Record<string, { highPain: number | null; poorSleep: number | null }> = {};

  SYMPTOM_KEYS.forEach(key => {
    let highPainTotal = 0, highPainCount = 0;
    let poorSleepTotal = 0, poorSleepCount = 0;

    keys.forEach(k => {
      const day = data.days[k];
      const audhd = data.audhd[k];
      if (!day || !audhd) return;

      const symptom = audhd.symptoms[key];
      if (!symptom?.happened) return;

      if (day.pain >= 7) {
        highPainTotal += symptom.severity;
        highPainCount++;
      }
      if (day.sleep <= 4) {
        poorSleepTotal += symptom.severity;
        poorSleepCount++;
      }
    });

    results[key] = {
      highPain: highPainCount >= 2 ? Math.round(highPainTotal / highPainCount * 10) / 10 : null,
      poorSleep: poorSleepCount >= 2 ? Math.round(poorSleepTotal / poorSleepCount * 10) / 10 : null,
    };
  });

  return results;
}

export function getRecentAuDHDLogs(data: StorageData, count: number = 5) {
  return Object.entries(data.audhd)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, count)
    .map(([dateKey, entry]) => {
      const firedSymptoms = SYMPTOM_KEYS
        .filter(k => entry.symptoms[k]?.happened)
        .map(k => ({
          key: k,
          severity: entry.symptoms[k].severity,
          note: entry.symptoms[k].note,
        }));
      return { dateKey, firedSymptoms };
    });
}

export function getMonthData(data: StorageData, year: number, month: number) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let logged = 0, totalPain = 0, totalMood = 0;
  const dayStatuses: (string | null)[] = [];

  for (let d = 1; d <= daysInMonth; d++) {
    const key = `${year}-${month + 1}-${d}`;
    const entry = data.days[key];
    if (entry?.saved) {
      logged++;
      totalPain += entry.pain;
      totalMood += entry.mood;
      dayStatuses.push(entry.win || 'full');
    } else {
      dayStatuses.push(null);
    }
  }

  return {
    dayStatuses,
    daysLogged: logged,
    avgPain: logged > 0 ? Math.round(totalPain / logged * 10) / 10 : 0,
    avgMood: logged > 0 ? Math.round(totalMood / logged * 10) / 10 : 0,
  };
}
