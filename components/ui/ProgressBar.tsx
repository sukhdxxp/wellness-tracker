import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  progress: number; // 0-100
  label?: string;
  color?: string;
  height?: number;
}

export function ProgressBar({ progress, label, color = colors.teal, height = 8 }: Props) {
  const clamped = Math.max(0, Math.min(100, progress));
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.track, { height }]}>
        <View style={[styles.fill, { width: `${clamped}%`, backgroundColor: color, height }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.textMid,
    marginBottom: 4,
  },
  track: {
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 4,
  },
});
