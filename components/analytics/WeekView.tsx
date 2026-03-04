import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors } from '@/config/theme';
import { StorageData } from '@/types';
import { getWeekAverages, getWeekChartData, getHabitCompletion } from '@/lib/analyticsHelpers';

interface Props {
  data: StorageData;
}

export function WeekView({ data }: Props) {
  const avgs = getWeekAverages(data);
  const chart = getWeekChartData(data);
  const habits = getHabitCompletion(data);

  return (
    <View>
      {/* Stat Boxes */}
      <View style={styles.statsRow}>
        <View style={[styles.statBox, { borderTopColor: colors.orange }]}>
          <Text style={styles.statValue}>{avgs.pain || '—'}</Text>
          <Text style={styles.statLabel}>Avg Pain</Text>
        </View>
        <View style={[styles.statBox, { borderTopColor: colors.teal }]}>
          <Text style={styles.statValue}>{avgs.mood || '—'}</Text>
          <Text style={styles.statLabel}>Avg Mood</Text>
        </View>
        <View style={[styles.statBox, { borderTopColor: colors.tealMid }]}>
          <Text style={styles.statValue}>{avgs.energy || '—'}</Text>
          <Text style={styles.statLabel}>Avg Energy</Text>
        </View>
      </View>

      {/* Simple Chart */}
      <Card>
        <Text style={styles.chartTitle}>7-Day Trend</Text>
        <View style={styles.chartGrid}>
          {chart.map((day, i) => (
            <View key={i} style={styles.chartCol}>
              <View style={styles.barGroup}>
                {day.pain != null && (
                  <View style={[styles.bar, { height: day.pain * 8, backgroundColor: colors.orange }]} />
                )}
                {day.mood != null && (
                  <View style={[styles.bar, { height: day.mood * 8, backgroundColor: colors.teal }]} />
                )}
                {day.energy != null && (
                  <View style={[styles.bar, { height: day.energy * 8, backgroundColor: colors.tealMid }]} />
                )}
              </View>
              <Text style={styles.chartLabel}>{day.label}</Text>
            </View>
          ))}
        </View>
        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.orange }]} />
            <Text style={styles.legendText}>Pain</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.teal }]} />
            <Text style={styles.legendText}>Mood</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.tealMid }]} />
            <Text style={styles.legendText}>Energy</Text>
          </View>
        </View>
      </Card>

      {/* Habit Completion */}
      <Card>
        <Text style={styles.chartTitle}>Habit Completion (7 days)</Text>
        <ProgressBar progress={habits.routine} label={`Routine ${habits.routine}%`} color={colors.teal} />
        <ProgressBar progress={habits.supps} label={`Supplements ${habits.supps}%`} color={colors.tealMid} />
        <ProgressBar progress={habits.meals} label={`Meals ${habits.meals}%`} color={colors.orange} />
        <ProgressBar progress={habits.protein} label={`Protein ${habits.protein}%`} color={colors.teal} />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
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
  chartTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.text,
    marginBottom: 12,
  },
  chartGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 100,
    paddingBottom: 4,
  },
  chartCol: {
    flex: 1,
    alignItems: 'center',
  },
  barGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
    flex: 1,
    justifyContent: 'flex-end',
  },
  bar: {
    width: 6,
    borderRadius: 3,
    minHeight: 2,
  },
  chartLabel: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 9,
    color: colors.textLight,
    marginTop: 4,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textMid,
  },
});
