import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors } from '@/config/theme';

interface Props {
  startWeight: number;
  targetWeight: number;
  currentWeight?: number;
}

export function ProgressToGoal({ startWeight, targetWeight, currentWeight }: Props) {
  const weight = currentWeight ?? startWeight;
  const totalToLose = startWeight - targetWeight;
  const lost = startWeight - weight;
  const progress = totalToLose > 0 ? (lost / totalToLose) * 100 : 0;
  const remaining = weight - targetWeight;

  return (
    <Card>
      <Text style={styles.title}>Progress to Goal</Text>
      <ProgressBar progress={progress} color={colors.teal} height={10} />
      <View style={styles.row}>
        <Text style={styles.label}>{weight.toFixed(1)} kg current</Text>
        <Text style={styles.label}>{remaining > 0 ? `${remaining.toFixed(1)} kg to go` : 'Goal reached!'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.small}>Start: {startWeight} kg</Text>
        <Text style={styles.small}>Goal: {targetWeight} kg</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.text,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  label: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.text,
  },
  small: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textLight,
  },
});
