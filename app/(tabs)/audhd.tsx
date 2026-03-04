import React from 'react';
import { ScrollView, Text, View, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuDHD } from '@/hooks/useAuDHD';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { SaveButton } from '@/components/ui/SaveButton';
import { SymptomCard } from '@/components/audhd/SymptomCard';
import { colors } from '@/config/theme';
import { formatDisplayDate } from '@/lib/dateUtils';

export default function AuDHDScreen() {
  const { entry, loading, save, toggleHappened, setSeverity, setNote } = useAuDHD();
  const { config } = useConfig();
  const { showToast } = useToast();

  const handleSave = async () => {
    await save();
    showToast('AuDHD log saved!');
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.purple} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.dateHeader}>{formatDisplayDate(new Date())}</Text>

      {/* About Box */}
      <Card borderColor={colors.purple}>
        <Text style={styles.aboutTitle}>AuDHD Symptom Tracker</Text>
        <Text style={styles.aboutText}>
          Log each symptom when it occurs, rate severity, and note triggers. This builds clinical data over time for pattern analysis.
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

      <SaveButton label="Save AuDHD Log" onPress={handleSave} color={colors.purple} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  content: {
    paddingBottom: 40,
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.cream,
  },
  dateHeader: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 20,
    color: colors.text,
    textAlign: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  aboutTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: colors.purple,
    marginBottom: 6,
  },
  aboutText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.textMid,
    lineHeight: 18,
  },
});
