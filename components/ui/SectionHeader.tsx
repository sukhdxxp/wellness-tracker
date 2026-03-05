import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { colors, fonts, sectionSpacing } from '@/config/theme';

interface Props {
  title: string;
  color?: string;
  secondary?: boolean;
  subtitle?: string;
}

export const SectionHeader = React.memo(function SectionHeader({ title, color, secondary = false, subtitle }: Props) {
  if (secondary) {
    return (
      <View style={styles.containerSecondary}>
        <View style={styles.secondaryRow}>
          <View style={[styles.secondaryDot, { backgroundColor: color || colors.textLight }]} />
          <Text style={[styles.titleSecondary, color ? { color } : undefined]}>{title}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={[styles.title, color ? { color } : { color: colors.text }]}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: sectionSpacing.loose + 4,
    marginBottom: 6,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 20,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
    marginTop: 3,
  },
  containerSecondary: {
    marginHorizontal: 16,
    marginTop: 18,
    marginBottom: 4,
  },
  secondaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  secondaryDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  titleSecondary: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.textMid,
    letterSpacing: -0.2,
  },
});
