import React from 'react';
import { ScrollView, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useBody } from '@/hooks/useBody';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { SaveButton } from '@/components/ui/SaveButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { MeasurementForm } from '@/components/body/MeasurementForm';
import { ProgressToGoal } from '@/components/body/ProgressToGoal';
import { HistoryTable } from '@/components/body/HistoryTable';
import { colors } from '@/config/theme';

export default function BodyScreen() {
  const { current, history, loading, setField, save } = useBody();
  const { config } = useConfig();
  const { showToast } = useToast();

  const handleSave = async () => {
    await save();
    showToast('Measurements saved!');
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.teal} />
      </View>
    );
  }

  const latestWeight = history.length > 0 ? history[0].weight : undefined;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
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

      <SaveButton label="Save Measurements" onPress={handleSave} color={colors.teal} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 40 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream },
});
