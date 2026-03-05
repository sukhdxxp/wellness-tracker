import React, { useCallback, useMemo } from 'react';
import { ScrollView, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useBody } from '@/hooks/useBody';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { pickRandom } from '@/lib/dateUtils';
import { Card } from '@/components/ui/Card';
import { StickyActionBar } from '@/components/ui/StickyActionBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TabErrorBoundary } from '@/components/ui/ErrorBoundary';
import { MeasurementForm } from '@/components/body/MeasurementForm';
import { ProgressToGoal } from '@/components/body/ProgressToGoal';
import { HistoryTable } from '@/components/body/HistoryTable';
import { colors, fonts } from '@/config/theme';

function BodyScreenContent() {
  const { current, history, loading, setField, save, reload } = useBody();

  useFocusEffect(useCallback(() => { reload(); }, [reload]));
  const { config } = useConfig();
  const { showToast } = useToast();

  const hasSavableState = useMemo(() => {
    const { date, ts, ...fields } = current;
    return Object.values(fields).some(v => v !== undefined && v !== null);
  }, [current]);

  const handleSave = async () => {
    const isFirst = history.length === 0;
    await save();
    if (isFirst) {
      showToast('First entry logged. This is your starting line.');
    } else {
      const msgs = [
        'Measurements saved. Progress over perfection.',
        'Logged. The trend matters, not the number.',
        'Saved. Every data point tells your story.',
      ];
      showToast(pickRandom(msgs));
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.teal} />
        <Text style={styles.loadingText}>Loading your progress...</Text>
      </View>
    );
  }

  const latestWeight = history.length > 0 ? history[0].weight : undefined;

  return (
    <View style={styles.screen}>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <SectionHeader title="Body Measurements" />
      <Card>
        <MeasurementForm values={current} onChange={setField} />
      </Card>

      <ProgressToGoal
        startWeight={config.bodyBaseline.startWeight}
        targetWeight={config.bodyBaseline.targetWeight}
        currentWeight={current.weight ?? latestWeight}
      />

      <HistoryTable entries={history} />
    </ScrollView>
    <StickyActionBar label="Save Measurements" onPress={handleSave} color={colors.teal} visible={hasSavableState} />
    </View>
  );
}

export default function BodyScreen() {
  return (
    <TabErrorBoundary fallbackTitle="Could not load measurements">
      <BodyScreenContent />
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  scroll: { flex: 1 },
  content: { paddingBottom: 160 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream, gap: 12 },
  loadingText: { fontFamily: fonts.body, fontSize: 14, color: colors.textLight },
});
