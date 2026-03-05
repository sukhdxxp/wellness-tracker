import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Trophy } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  startWeight: number;
  targetWeight: number;
  currentWeight?: number;
}

export const ProgressToGoal = React.memo(function ProgressToGoal({ startWeight, targetWeight, currentWeight }: Props) {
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
        {remaining > 0 ? (
          <Text style={styles.label}>{remaining.toFixed(1)} kg to go</Text>
        ) : (
          <View style={styles.goalReachedRow}>
            <Trophy size={14} color={colors.teal} strokeWidth={2} />
            <Text style={styles.goalReachedText}>Goal reached</Text>
          </View>
        )}
      </View>
      <View style={styles.row}>
        <Text style={styles.small}>Start: {startWeight} kg</Text>
        <Text style={styles.small}>Goal: {targetWeight} kg</Text>
      </View>
    </Card>
  );
});

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.heading,
    fontSize: 17,
    color: colors.text,
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.text,
  },
  small: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
  },
  goalReachedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  goalReachedText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.teal,
  },
});
