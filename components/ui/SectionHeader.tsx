import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  title: string;
  color?: string;
}

export function SectionHeader({ title, color = colors.textMid }: Props) {
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color }]}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 14,
    marginTop: 16,
    marginBottom: 4,
  },
  title: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
});
