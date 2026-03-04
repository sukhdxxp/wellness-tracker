import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '@/config/theme';
import { DayEntry } from '@/types';

interface Props {
  win: DayEntry['win'];
  onSelect: (win: DayEntry['win']) => void;
}

const OPTIONS: { value: DayEntry['win']; label: string; color: string }[] = [
  { value: 'full', label: 'Full Win', color: colors.teal },
  { value: 'partial', label: 'Partial', color: colors.tealMid },
  { value: 'min', label: 'Minimum', color: colors.orange },
];

export function WinSelector({ win, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {OPTIONS.map(opt => {
        const active = win === opt.value;
        return (
          <TouchableOpacity
            key={opt.value}
            style={[styles.button, active && { backgroundColor: opt.color, borderColor: opt.color }]}
            onPress={() => onSelect(opt.value)}
            activeOpacity={0.7}
          >
            <Text style={[styles.text, active && { color: '#ffffff' }]}>{opt.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 14,
    marginTop: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  text: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.textMid,
  },
});
