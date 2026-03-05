import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, fonts } from '@/config/theme';
import { MeasurementEntry } from '@/types';
import { keyToDate, formatShortDate } from '@/lib/dateUtils';

interface Props {
  entries: MeasurementEntry[];
}

export function HistoryTable({ entries }: Props) {
  const recent = entries.slice(0, 6);

  if (recent.length === 0) {
    return (
      <Card>
        <Text style={styles.emptyTitle}>Your first entry is waiting</Text>
        <Text style={styles.empty}>
          Log a measurement above and it will appear here. Even one data point is a starting line.
        </Text>
      </Card>
    );
  }

  return (
    <Card>
      <Text style={styles.title}>Measurement History</Text>
      <View style={styles.headerRow}>
        <Text style={[styles.cell, styles.headerCell]}>Date</Text>
        <Text style={[styles.cell, styles.headerCell]}>Weight</Text>
        <Text style={[styles.cell, styles.headerCell]}>Waist</Text>
        <Text style={[styles.cell, styles.headerCell]}>BF%</Text>
        <Text style={[styles.cell, styles.headerCell]}>Muscle</Text>
      </View>
      {recent.map((e, i) => (
        <View key={i} style={[styles.row, i % 2 === 0 && { backgroundColor: colors.cream }]}>
          <Text style={styles.cell}>{formatShortDate(keyToDate(e.date))}</Text>
          <Text style={styles.cell}>{e.weight ?? '\u2014'}</Text>
          <Text style={styles.cell}>{e.waist ?? '\u2014'}</Text>
          <Text style={styles.cell}>{e.bf ?? '\u2014'}</Text>
          <Text style={styles.cell}>{e.muscle ?? '\u2014'}</Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.bodyBold,
    fontSize: 15,
    color: colors.text,
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 6,
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    paddingVertical: 6,
    borderRadius: 4,
  },
  cell: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.text,
    textAlign: 'center',
  },
  headerCell: {
    fontFamily: fonts.bodyBold,
    fontSize: 12,
    color: colors.textMid,
  },
  emptyTitle: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.teal,
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  empty: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    paddingBottom: 12,
    lineHeight: 20,
  },
});
