import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors } from '@/config/theme';
import { StorageData } from '@/types';
import { getMonthData } from '@/lib/analyticsHelpers';
import { getDaysInMonth, getFirstDayOfMonth, todayKey } from '@/lib/dateUtils';

interface Props {
  data: StorageData;
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAY_LABELS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function CalendarView({ data }: Props) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const monthData = getMonthData(data, year, month);
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const todayK = todayKey();

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear(year - 1); }
    else setMonth(month - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear(year + 1); }
    else setMonth(month + 1);
  };

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <View>
      {/* Month Nav */}
      <View style={styles.navRow}>
        <TouchableOpacity onPress={prevMonth}><Text style={styles.navArrow}>←</Text></TouchableOpacity>
        <Text style={styles.monthTitle}>{MONTHS[month]} {year}</Text>
        <TouchableOpacity onPress={nextMonth}><Text style={styles.navArrow}>→</Text></TouchableOpacity>
      </View>

      {/* Calendar Grid */}
      <Card>
        <View style={styles.dayLabelsRow}>
          {DAY_LABELS.map((l, i) => <Text key={i} style={styles.dayLabel}>{l}</Text>)}
        </View>
        <View style={styles.grid}>
          {cells.map((day, i) => {
            if (day === null) return <View key={i} style={styles.cell} />;

            const dayKey = `${year}-${month + 1}-${day}`;
            const status = monthData.dayStatuses[day - 1];
            const isToday = dayKey === todayK;

            let cellStyle = styles.cellEmpty;
            if (status === 'full' || status === 'partial') cellStyle = styles.cellFull;
            else if (status === 'min') cellStyle = styles.cellMin;

            return (
              <View key={i} style={[styles.cell, cellStyle, isToday && styles.cellToday]}>
                <Text style={[styles.cellText, (status === 'full' || status === 'partial') && { color: '#ffffff' }]}>{day}</Text>
              </View>
            );
          })}
        </View>
      </Card>

      {/* Monthly Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{monthData.daysLogged}</Text>
          <Text style={styles.statLabel}>Days Logged</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{monthData.avgPain || '—'}</Text>
          <Text style={styles.statLabel}>Avg Pain</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{monthData.avgMood || '—'}</Text>
          <Text style={styles.statLabel}>Avg Mood</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 14,
    marginBottom: 4,
  },
  navArrow: {
    fontSize: 20,
    color: colors.teal,
    padding: 8,
  },
  monthTitle: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 18,
    color: colors.text,
  },
  dayLabelsRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dayLabel: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    color: colors.textLight,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  cell: {
    width: '14.28%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 2,
  },
  cellEmpty: {
    backgroundColor: 'transparent',
  },
  cellFull: {
    backgroundColor: colors.teal,
    borderRadius: 6,
  },
  cellMin: {
    backgroundColor: colors.tealLight,
    borderWidth: 1.5,
    borderColor: colors.teal,
    borderRadius: 6,
  },
  cellToday: {
    borderWidth: 2,
    borderColor: colors.teal,
    borderRadius: 6,
  },
  cellText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 14,
    marginTop: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 3,
    borderTopColor: colors.teal,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 24,
    color: colors.text,
  },
  statLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: colors.textLight,
    marginTop: 2,
  },
});
