import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  label: string;
  value: number;
  onValueChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  color?: string;
}

export function Slider({ label, value, onValueChange, min = 1, max = 10, step = 1, color = colors.teal }: Props) {
  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.sliderRow}>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onValueChange(Number(e.target.value))}
            style={{
              flex: 1,
              accentColor: color,
              height: 4,
              cursor: 'pointer',
            }}
          />
          <Text style={[styles.value, { color }]}>{value}</Text>
        </View>
      </View>
    );
  }

  // Native fallback: simple text-based stepper
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.sliderRow}>
        <View style={{ flex: 1, height: 4, backgroundColor: colors.border, borderRadius: 2 }}>
          <View style={{ width: `${((value - min) / (max - min)) * 100}%`, height: 4, backgroundColor: color, borderRadius: 2 }} />
        </View>
        <Text style={[styles.value, { color }]}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.textMid,
    marginBottom: 6,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  value: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 16,
    width: 28,
    textAlign: 'right',
  },
});
