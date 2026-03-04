import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors } from '@/config/theme';
import { StorageData, AuDHDSymptomKey } from '@/types';
import { getAuDHDWeeklySnapshot, getCorrelationTable, getRecentAuDHDLogs } from '@/lib/analyticsHelpers';
import { keyToDate, formatShortDate } from '@/lib/dateUtils';
import { exportData } from '@/lib/exportImport';

const SYMPTOM_LABELS: Record<AuDHDSymptomKey, string> = {
  sensory: 'Sensory', rumination: 'Rumination', rsd: 'RSD', exec: 'Exec Dysfunction',
  emotional: 'Emotional', masking: 'Masking', hyperfocus: 'Hyperfocus', shutdown: 'Shutdown',
};

const SYMPTOM_COLORS: Record<AuDHDSymptomKey, string> = {
  sensory: colors.purple, rumination: colors.purpleMid, rsd: colors.orange, exec: colors.teal,
  emotional: colors.tealMid, masking: colors.yellow, hyperfocus: colors.red, shutdown: colors.blue,
};

interface Props {
  data: StorageData;
}

export function AuDHDView({ data }: Props) {
  const snapshot = getAuDHDWeeklySnapshot(data);
  const correlation = getCorrelationTable(data);
  const recentLogs = getRecentAuDHDLogs(data);

  const severityBadge = (sev: number) => {
    if (sev <= 3) return { label: 'Low', color: colors.teal };
    if (sev <= 6) return { label: 'Mid', color: colors.orange };
    return { label: 'High', color: colors.red };
  };

  return (
    <View>
      {/* Snapshot Stats */}
      <View style={styles.statsRow}>
        <View style={[styles.statBox, { borderTopColor: colors.purple }]}>
          <Text style={styles.statValue}>{snapshot.daysLogged}</Text>
          <Text style={styles.statLabel}>Days Logged</Text>
        </View>
        <View style={[styles.statBox, { borderTopColor: colors.purpleMid }]}>
          <Text style={[styles.statValue, { fontSize: 14 }]}>{snapshot.mostFrequent}</Text>
          <Text style={styles.statLabel}>Most Frequent</Text>
        </View>
        <View style={[styles.statBox, { borderTopColor: colors.orange }]}>
          <Text style={styles.statValue}>{snapshot.avgSeverity || '—'}</Text>
          <Text style={styles.statLabel}>Avg Severity</Text>
        </View>
      </View>

      {/* Correlation Table */}
      <Card>
        <Text style={styles.sectionTitle}>Symptom Correlations</Text>
        <View style={styles.corrHeader}>
          <Text style={[styles.corrCell, { flex: 2 }]}>Symptom</Text>
          <Text style={styles.corrCell}>Pain ≥7</Text>
          <Text style={styles.corrCell}>Sleep ≤4</Text>
        </View>
        {(Object.keys(SYMPTOM_LABELS) as AuDHDSymptomKey[]).map(key => (
          <View key={key} style={styles.corrRow}>
            <Text style={[styles.corrCell, { flex: 2, color: SYMPTOM_COLORS[key] }]}>{SYMPTOM_LABELS[key]}</Text>
            <Text style={styles.corrCell}>{correlation[key]?.highPain ?? '—'}</Text>
            <Text style={styles.corrCell}>{correlation[key]?.poorSleep ?? '—'}</Text>
          </View>
        ))}
      </Card>

      {/* Recent Logs */}
      <Card>
        <Text style={styles.sectionTitle}>Recent AuDHD Logs</Text>
        {recentLogs.length === 0 ? (
          <Text style={styles.empty}>No logs yet</Text>
        ) : (
          recentLogs.map((log, i) => (
            <View key={i} style={styles.logEntry}>
              <Text style={styles.logDate}>{formatShortDate(keyToDate(log.dateKey))}</Text>
              <View style={styles.logSymptoms}>
                {log.firedSymptoms.map((s, j) => {
                  const badge = severityBadge(s.severity);
                  return (
                    <View key={j} style={styles.logSymptom}>
                      <Text style={[styles.logSymptomName, { color: SYMPTOM_COLORS[s.key as AuDHDSymptomKey] }]}>
                        {SYMPTOM_LABELS[s.key as AuDHDSymptomKey]}
                      </Text>
                      <Text style={[styles.badge, { backgroundColor: badge.color }]}>{badge.label} {s.severity}</Text>
                      {s.note ? <Text style={styles.logNote}>{s.note}</Text> : null}
                    </View>
                  );
                })}
                {log.firedSymptoms.length === 0 && <Text style={styles.empty}>No symptoms recorded</Text>}
              </View>
            </View>
          ))
        )}
      </Card>

      {/* Export */}
      <TouchableOpacity style={styles.exportBtn} onPress={() => exportData()} activeOpacity={0.7}>
        <Text style={styles.exportText}>Export Data</Text>
      </TouchableOpacity>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 24,
    color: colors.text,
  },
  statLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: colors.textLight,
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.text,
    marginBottom: 10,
  },
  corrHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 6,
  },
  corrRow: {
    flexDirection: 'row',
    paddingVertical: 5,
  },
  corrCell: {
    flex: 1,
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textMid,
    textAlign: 'center',
  },
  logEntry: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 10,
    marginBottom: 10,
  },
  logDate: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.text,
    marginBottom: 4,
  },
  logSymptoms: {
    gap: 4,
  },
  logSymptom: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  logSymptomName: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
  },
  badge: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 9,
    color: '#ffffff',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  logNote: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textLight,
    fontStyle: 'italic',
  },
  empty: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textLight,
    textAlign: 'center',
    paddingVertical: 10,
  },
  exportBtn: {
    marginHorizontal: 14,
    marginTop: 14,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.purple,
    alignItems: 'center',
  },
  exportText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: '#ffffff',
  },
});
