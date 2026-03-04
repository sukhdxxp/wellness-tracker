import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
  activeColor?: string;
  activeBg?: string;
}

export function PillButton({ label, selected, onPress, activeColor = '#ffffff', activeBg = colors.teal }: Props) {
  return (
    <TouchableOpacity
      style={[styles.pill, selected && { backgroundColor: activeBg, borderColor: activeBg }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.text, selected && { color: activeColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginRight: 6,
    marginBottom: 6,
  },
  text: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.textMid,
  },
});
