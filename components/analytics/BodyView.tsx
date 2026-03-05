import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StatBox } from '@/components/ui/StatBox';
import { colors, fonts } from '@/config/theme';
import { StorageData, AppConfig } from '@/types';

interface Props {
  data: StorageData;
  config: AppConfig;
}

export function BodyView({ data, config }: Props) {
  const measurements = data.meas || [];
  const latest = measurements.length > 0 ? measurements[measurements.length - 1] : null;
  const baseline = config.bodyBaseline;

  return (
    <View>
      {/* Baseline Stats */}
      <View style={styles.statsRow}>
        <StatBox value={baseline.startWeight} label="Start Weight" unit="kg" borderColor={colors.teal} />
        <StatBox value={baseline.bodyFat} label="Start BF%" unit="%" borderColor={colors.teal} />
        <StatBox value={baseline.targetWeight} label="Target Weight" unit="kg" borderColor={colors.teal} />
      </View>

      {/* Current vs Baseline */}
      {latest && (
        <Card>
          <Text style={styles.sectionTitle}>Current vs Baseline</Text>
          {latest.weight != null && (
            <View style={styles.compRow}>
              <Text style={styles.compLabel}>Weight</Text>
              <Text style={styles.compBaseline}>{baseline.startWeight} kg</Text>
              <Text style={styles.compArrow}>{'\u2192'}</Text>
              <Text style={[styles.compCurrent, { color: latest.weight < baseline.startWeight ? colors.teal : colors.orange }]}>
                {latest.weight} kg
              </Text>
              <Text style={styles.compDelta}>
                ({(latest.weight - baseline.startWeight) > 0 ? '+' : ''}{(latest.weight - baseline.startWeight).toFixed(1)})
              </Text>
            </View>
          )}
          {latest.bf != null && (
            <View style={styles.compRow}>
              <Text style={styles.compLabel}>Body Fat</Text>
              <Text style={styles.compBaseline}>{baseline.bodyFat}%</Text>
              <Text style={styles.compArrow}>{'\u2192'}</Text>
              <Text style={[styles.compCurrent, { color: latest.bf < baseline.bodyFat ? colors.teal : colors.orange }]}>
                {latest.bf}%
              </Text>
              <Text style={styles.compDelta}>
                ({(latest.bf - baseline.bodyFat) > 0 ? '+' : ''}{(latest.bf - baseline.bodyFat).toFixed(1)})
              </Text>
            </View>
          )}
          {latest.muscle != null && (
            <View style={styles.compRow}>
              <Text style={styles.compLabel}>Muscle</Text>
              <Text style={styles.compBaseline}>{baseline.muscleMass} kg</Text>
              <Text style={styles.compArrow}>{'\u2192'}</Text>
              <Text style={[styles.compCurrent, { color: latest.muscle > baseline.muscleMass ? colors.teal : colors.orange }]}>
                {latest.muscle} kg
              </Text>
              <Text style={styles.compDelta}>
                ({(latest.muscle - baseline.muscleMass) > 0 ? '+' : ''}{(latest.muscle - baseline.muscleMass).toFixed(1)})
              </Text>
            </View>
          )}
        </Card>
      )}

      {/* Measurement Trend */}
      <Card>
        <Text style={styles.sectionTitle}>Measurement Trend</Text>
        {measurements.length === 0 ? (
          <Text style={styles.empty}>No measurements yet. Head to the Body tab to log your first one -- every journey needs a starting point.</Text>
        ) : (
          measurements.slice(-8).reverse().map((m, i) => (
            <View key={i} style={[styles.trendRow, i % 2 === 0 && { backgroundColor: colors.cream }]}>
              <Text style={styles.trendDate}>{m.date}</Text>
              <Text style={styles.trendVal}>{m.weight ?? '\u2014'} kg</Text>
              <Text style={styles.trendVal}>{m.bf ?? '\u2014'}%</Text>
              <Text style={styles.trendVal}>{m.waist ?? '\u2014'} cm</Text>
            </View>
          ))
        )}
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginHorizontal: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontFamily: fonts.heading,
    fontSize: 17,
    color: colors.text,
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  compRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
  },
  compLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
    width: 65,
  },
  compBaseline: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
  },
  compArrow: {
    fontSize: 12,
    color: colors.textLight,
  },
  compCurrent: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
  },
  compDelta: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 7,
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  trendDate: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.textMid,
    flex: 1,
  },
  trendVal: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.text,
    flex: 1,
    textAlign: 'center',
  },
  empty: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    paddingVertical: 10,
    lineHeight: 20,
  },
});
