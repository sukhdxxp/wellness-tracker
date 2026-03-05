import React, { useCallback } from 'react';
import { ScrollView, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useAuDHD } from '@/hooks/useAuDHD';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { StickyActionBar } from '@/components/ui/StickyActionBar';
import { SymptomCard } from '@/components/audhd/SymptomCard';
import { TabErrorBoundary } from '@/components/ui/ErrorBoundary';
import { colors, fonts } from '@/config/theme';
import { formatDisplayDate, pickRandom } from '@/lib/dateUtils';

function AuDHDScreenContent() {
  const { entry, loading, dirty, save, reload, toggleHappened, setSeverity, setNote } = useAuDHD();

  useFocusEffect(useCallback(() => { reload(); }, [reload]));
  const { config } = useConfig();
  const { showToast } = useToast();


  const handleSave = async () => {
    await save();
    const msgs = [
      'Logged. Noticing patterns is a superpower.',
      'Saved. This data is for you, not against you.',
      'Noted. Understanding yourself takes courage.',
    ];
    showToast(pickRandom(msgs));
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.purple} />
        <Text style={styles.loadingText}>Loading your symptom log...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.dateHeader}>{formatDisplayDate(new Date())}</Text>

      {/* About Box */}
      <Card borderColor={colors.purple}>
        <Text style={styles.aboutTitle}>Your symptom log</Text>
        <Text style={styles.aboutText}>
          Tap what showed up today, note what triggered it. Over time, this helps you see patterns -- and patterns give you power.
        </Text>
      </Card>

      {/* Symptom Cards */}
      {config.audhdSymptoms.map(def => (
        <SymptomCard
          key={def.key}
          definition={def}
          entry={entry.symptoms[def.key]}
          onToggle={() => toggleHappened(def.key)}
          onSeverityChange={(v) => setSeverity(def.key, v)}
          onNoteChange={(t) => setNote(def.key, t)}
        />
      ))}
    </ScrollView>
    <StickyActionBar label="Save AuDHD Log" onPress={handleSave} color={colors.purple} visible={dirty} />
    </View>
  );
}

export default function AuDHDScreen() {
  return (
    <TabErrorBoundary fallbackTitle="Could not load symptom log">
      <AuDHDScreenContent />
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 160,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.cream,
    gap: 12,
  },
  loadingText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
  },
  dateHeader: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.text,
    textAlign: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  aboutTitle: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.purple,
    marginBottom: 6,
  },
  aboutText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMid,
    lineHeight: 20,
  },
});
