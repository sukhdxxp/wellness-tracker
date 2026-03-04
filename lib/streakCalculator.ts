import { StorageData } from '@/types';
import { dateToKey } from './dateUtils';

export function calculateStreak(data: StorageData): number {
  let streak = 0;
  const d = new Date();

  // Check if today is saved — if not, start from yesterday
  const todayK = dateToKey(d);
  if (!data.days[todayK]?.saved) {
    d.setDate(d.getDate() - 1);
  }

  while (true) {
    const key = dateToKey(d);
    if (data.days[key]?.saved) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
