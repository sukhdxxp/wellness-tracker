import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors } from '@/config/theme';

interface Props {
  items: string[];
}

export function RedDayProtocol({ items }: Props) {
  return (
    <Card borderColor={colors.orange}>
      <Text style={styles.title}>Hard days — this is enough</Text>
      {items.map((item, i) => (
        <Text key={i} style={styles.item}>✓  {item}</Text>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 16,
    color: colors.orange,
    marginBottom: 10,
  },
  item: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.textMid,
    paddingVertical: 3,
  },
});
