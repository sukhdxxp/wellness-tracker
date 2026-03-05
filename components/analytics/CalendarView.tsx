import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { StatBox } from '@/components/ui/StatBox';
import { colors, fonts } from '@/config/theme';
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
        <TouchableOpacity onPress={prevMonth} style={styles.navBtn} accessibilityRole="button" accessibilityLabel="Previous month"><ChevronLeft size={20} color={colors.teal} strokeWidth={2} /></TouchableOpacity>
        <Text style={styles.monthTitle}>{MONTHS[month]} {year}</Text>
        <TouchableOpacity onPress={nextMonth} style={styles.navBtn} accessibilityRole="button" accessibilityLabel="Next month"><ChevronRight size={20} color={colors.teal} strokeWidth={2} /></TouchableOpacity>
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
                <Text style={[styles.cellText, (status === 'full' || status === 'partial') && { color: colors.white }]}>{day}</Text>
              </View>
            );
          })}
        </View>
      </Card>

      {/* Monthly Stats */}
      <View style={styles.statsRow}>
        <StatBox value={monthData.daysLogged} label="Days Logged" borderColor={colors.teal} />
        <StatBox value={monthData.avgPain || '\u2014'} label="Avg Pain" borderColor={colors.teal} />
        <StatBox value={monthData.avgMood || '\u2014'} label="Avg Mood" borderColor={colors.teal} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 4,
  },
  navBtn: {
    padding: 10,
  },
  monthTitle: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    letterSpacing: -0.5,
  },
  dayLabelsRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dayLabel: {
    flex: 1,
    textAlign: 'center',
    fontFamily: fonts.bodyBold,
    fontSize: 12,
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
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.text,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 10,
  },
});
