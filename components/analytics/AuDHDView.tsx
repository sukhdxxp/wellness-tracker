import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { StatBox } from '@/components/ui/StatBox';
import { colors, fonts } from '@/config/theme';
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
        <StatBox value={snapshot.daysLogged} label="Days Logged" borderColor={colors.purple} />
        <StatBox value={snapshot.mostFrequent} label="Most Frequent" borderColor={colors.purpleMid} valueFontSize={14} />
        <StatBox value={snapshot.avgSeverity || '\u2014'} label="Avg Severity" borderColor={colors.orange} />
      </View>

      {/* Correlation Table */}
      <Card>
        <Text style={styles.sectionTitle}>Symptom Correlations</Text>
        <View style={styles.corrHeader}>
          <Text style={[styles.corrCell, { flex: 2 }]}>Symptom</Text>
          <Text style={styles.corrCell}>Pain {'\u2265'}7</Text>
          <Text style={styles.corrCell}>Sleep {'\u2264'}4</Text>
        </View>
        {(Object.keys(SYMPTOM_LABELS) as AuDHDSymptomKey[]).map(key => (
          <View key={key} style={styles.corrRow}>
            <Text style={[styles.corrCell, { flex: 2, color: SYMPTOM_COLORS[key] }]}>{SYMPTOM_LABELS[key]}</Text>
            <Text style={styles.corrCell}>{correlation[key]?.highPain ?? '\u2014'}</Text>
            <Text style={styles.corrCell}>{correlation[key]?.poorSleep ?? '\u2014'}</Text>
          </View>
        ))}
      </Card>

      {/* Recent Logs */}
      <Card>
        <Text style={styles.sectionTitle}>Recent AuDHD Logs</Text>
        {recentLogs.length === 0 ? (
          <Text style={styles.empty}>No logs yet. Your first entry will appear here -- and that is where the patterns begin.</Text>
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
                {log.firedSymptoms.length === 0 && <Text style={styles.empty}>A quiet day. Those matter too.</Text>}
              </View>
            </View>
          ))
        )}
      </Card>

      {/* Export */}
      <TouchableOpacity style={styles.exportBtn} onPress={() => exportData()} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel="Export data">
        <Text style={styles.exportText}>Export Data</Text>
      </TouchableOpacity>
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
  corrHeader: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 6,
  },
  corrRow: {
    flexDirection: 'row',
    paddingVertical: 6,
  },
  corrCell: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 13,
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
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.text,
    marginBottom: 4,
  },
  logSymptoms: {
    gap: 6,
  },
  logSymptom: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
  },
  logSymptomName: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
  },
  badge: {
    fontFamily: fonts.bodyBold,
    fontSize: 11,
    color: colors.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: 'hidden',
  },
  logNote: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
    fontStyle: 'italic',
  },
  empty: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    paddingVertical: 10,
  },
  exportBtn: {
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.purple,
    alignItems: 'center',
  },
  exportText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.white,
  },
});
