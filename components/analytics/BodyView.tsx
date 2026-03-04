import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { colors } from '@/config/theme';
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
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{baseline.startWeight}</Text>
          <Text style={styles.statUnit}>kg</Text>
          <Text style={styles.statLabel}>Start Weight</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{baseline.bodyFat}</Text>
          <Text style={styles.statUnit}>%</Text>
          <Text style={styles.statLabel}>Start BF%</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{baseline.muscleMass}</Text>
          <Text style={styles.statUnit}>kg</Text>
          <Text style={styles.statLabel}>Start Muscle</Text>
        </View>
      </View>

      {/* Current vs Baseline */}
      {latest && (
        <Card>
          <Text style={styles.sectionTitle}>Current vs Baseline</Text>
          {latest.weight != null && (
            <View style={styles.compRow}>
              <Text style={styles.compLabel}>Weight</Text>
              <Text style={styles.compBaseline}>{baseline.startWeight} kg</Text>
              <Text style={styles.compArrow}>→</Text>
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
              <Text style={styles.compArrow}>→</Text>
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
              <Text style={styles.compArrow}>→</Text>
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
          <Text style={styles.empty}>No measurements yet</Text>
        ) : (
          measurements.slice(-8).reverse().map((m, i) => (
            <View key={i} style={[styles.trendRow, i % 2 === 0 && { backgroundColor: colors.cream }]}>
              <Text style={styles.trendDate}>{m.date}</Text>
              <Text style={styles.trendVal}>{m.weight ?? '—'} kg</Text>
              <Text style={styles.trendVal}>{m.bf ?? '—'}%</Text>
              <Text style={styles.trendVal}>{m.waist ?? '—'} cm</Text>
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
    marginHorizontal: 14,
    marginTop: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 3,
    borderTopColor: colors.teal,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 22,
    color: colors.text,
  },
  statUnit: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textLight,
  },
  statLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 9,
    color: colors.textLight,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.text,
    marginBottom: 10,
  },
  compRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 4,
  },
  compLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.textMid,
    width: 60,
  },
  compBaseline: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textLight,
  },
  compArrow: {
    fontSize: 10,
    color: colors.textLight,
  },
  compCurrent: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
  },
  compDelta: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textLight,
  },
  trendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 4,
  },
  trendDate: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: colors.textMid,
    flex: 1,
  },
  trendVal: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.text,
    flex: 1,
    textAlign: 'center',
  },
  empty: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textLight,
    textAlign: 'center',
    paddingVertical: 10,
  },
});
