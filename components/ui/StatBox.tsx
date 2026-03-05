import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  value: string | number;
  label: string;
  unit?: string;
  borderColor?: string;
  valueFontSize?: number;
}

export const StatBox = React.memo(function StatBox({ value, label, unit, borderColor = colors.teal, valueFontSize }: Props) {
  // Create a subtle tinted background from the accent color
  const tintBg = `${borderColor}0A`;
  const accentLine = `${borderColor}30`;

  return (
    <View style={[styles.container, { backgroundColor: tintBg }]}>
      <View style={[styles.accentBar, { backgroundColor: accentLine }]} />
      <View style={styles.content}>
        <Text style={styles.label}>{label}</Text>
        <View style={styles.valueRow}>
          <Text
            style={[
              styles.value,
              { color: borderColor },
              valueFontSize != null && { fontSize: valueFontSize },
            ]}
          >
            {value}
          </Text>
          {unit ? <Text style={[styles.unit, { color: `${borderColor}99` }]}>{unit}</Text> : null}
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  content: {
    padding: 14,
    paddingTop: 16,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textLight,
    marginBottom: 6,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
  },
  value: {
    fontFamily: fonts.heading,
    fontSize: 30,
    letterSpacing: -1,
  },
  unit: {
    fontFamily: fonts.body,
    fontSize: 13,
    marginBottom: 2,
  },
});
