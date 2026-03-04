import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '@/config/theme';
import { DayEntry } from '@/types';

interface Props {
  streak: number;
  win: DayEntry['win'];
}

export function StreakBar({ streak, win }: Props) {
  const winLabels: Record<string, { label: string; bg: string }> = {
    full: { label: 'Full Win', bg: colors.teal },
    partial: { label: 'Partial', bg: colors.tealMid },
    min: { label: 'Minimum', bg: colors.orange },
  };
  const current = win ? winLabels[win] : null;

  return (
    <View style={styles.bar}>
      <View style={styles.left}>
        <Text style={styles.number}>{streak}</Text>
        <Text style={styles.label}>day streak</Text>
      </View>
      {current && (
        <View style={[styles.winPill, { backgroundColor: current.bg }]}>
          <Text style={styles.winText}>{current.label}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.teal,
    marginHorizontal: 14,
    marginTop: 10,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  number: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 32,
    color: '#ffffff',
  },
  label: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
  winPill: {
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  winText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: '#ffffff',
  },
});
