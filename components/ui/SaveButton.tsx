import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
}

export function SaveButton({ label, onPress, color = colors.teal }: Props) {
  return (
    <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 14,
    marginTop: 14,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  text: {
    color: '#ffffff',
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
  },
});
