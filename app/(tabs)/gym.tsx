import React, { useState, useCallback, useMemo } from 'react';
import { ScrollView, Text, View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ArrowRight } from 'lucide-react-native';
import { useGym } from '@/hooks/useGym';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { StickyActionBar } from '@/components/ui/StickyActionBar';
import { PillTabs } from '@/components/ui/PillTabs';
import { TabErrorBoundary } from '@/components/ui/ErrorBoundary';
import { SessionHeader } from '@/components/gym/SessionHeader';
import { ExerciseCard } from '@/components/gym/ExerciseCard';
import { colors, fonts } from '@/config/theme';
import { formatDisplayDate, keyToDate, formatShortDate, pickRandom } from '@/lib/dateUtils';

const TABS = [
  { key: 'session', label: "Today's Session" },
  { key: 'history', label: 'History' },
];

function GymScreenContent() {
  const [view, setView] = useState('session');
  const { session, allSessions, loading, save, reload, setSessionField, addExercise, updateExercise, removeExercise } = useGym();

  useFocusEffect(useCallback(() => { reload(); }, [reload]));
  const { config } = useConfig();
  const { showToast } = useToast();

  const hasSavableState = useMemo(() => {
    return view === 'session';
  }, [view, session.exercises.length]);

  const handleSave = async () => {
    await save();
    const msgs = [
      'Session logged. You showed up.',
      'Saved. Consistency beats intensity.',
      'Logged. Your body thanks you.',
    ];
    showToast(pickRandom(msgs));
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.green} />
        <Text style={styles.loadingText}>Loading your gym log...</Text>
      </View>
    );
  }

  // Sort sessions by date for history
  const sessionList = Object.entries(allSessions)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 10);

  return (
    <View style={styles.screen}>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <PillTabs tabs={TABS} activeKey={view} onSelect={setView} activeColor={colors.green} />

      {view === 'session' ? (
        <>
          <Text style={styles.dateHeader}>{formatDisplayDate(new Date())}</Text>
          <Card>
            <SessionHeader session={session} onChangeField={setSessionField} />
          </Card>

          {/* Modified Session Protocol -- reframed as supportive guidance */}
          {(session.painBefore >= 6 || session.energyBefore <= 3) && (
            <Card borderColor={colors.orange}>
              <Text style={styles.protocolTitle}>Your body is asking for gentleness today</Text>
              <Text style={styles.protocolHint}>Showing up is the hard part. Here is a plan that respects where you are right now.</Text>
              <Text style={styles.protocolItem}>1. 10 min treadmill walk, gentle pace</Text>
              <Text style={styles.protocolItem}>2. 2 x 15 leg press at 50% weight</Text>
              <Text style={styles.protocolItem}>3. 2 x 15 lat pulldown at 50% weight</Text>
              <Text style={styles.protocolItem}>4. Leave with your head up -- log as "Modified"</Text>
              <Text style={styles.protocolGuard}>Skip today: overhead pressing, loaded spinal flexion, heavy compounds</Text>
            </Card>
          )}

          {session.exercises.map((ex, i) => (
            <ExerciseCard
              key={i}
              exercise={ex}
              index={i}
              onChange={(updated) => updateExercise(i, updated)}
              onRemove={() => removeExercise(i)}
            />
          ))}

          <TouchableOpacity style={styles.addBtn} onPress={addExercise} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel="Add exercise">
            <Text style={styles.addBtnText}>+ Add Exercise</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.historyTitle}>Session History</Text>
          {sessionList.length === 0 ? (
            <Card>
              <Text style={styles.emptyTitle}>Your gym journey starts here</Text>
              <Text style={styles.empty}>Log your first session on the Today tab. Every rep counts, even the modified ones.</Text>
            </Card>
          ) : (
            sessionList.map(([dateKey, s]) => (
              <Card key={dateKey}>
                <View style={styles.histRow}>
                  <Text style={styles.histDate}>{formatShortDate(keyToDate(dateKey))}</Text>
                  <Text style={styles.histGroup}>{s.muscleGroup}</Text>
                  <Text style={styles.histRating}>{s.sessionRating}</Text>
                </View>
                <View style={styles.histPainRow}>
                  <Text style={styles.histDetail}>
                    {s.exercises.length} exercises · Pain {s.painBefore}
                  </Text>
                  <ArrowRight size={10} color={colors.textMid} strokeWidth={2} />
                  <Text style={styles.histDetail}>{s.painAfter}</Text>
                </View>
                {s.notes ? <Text style={styles.histNotes}>{s.notes}</Text> : null}
              </Card>
            ))
          )}
        </>
      )}
    </ScrollView>
    <StickyActionBar label="Save Session" onPress={handleSave} color={colors.green} visible={hasSavableState} />
    </View>
  );
}

export default function GymScreen() {
  return (
    <TabErrorBoundary fallbackTitle="Could not load gym session">
      <GymScreenContent />
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  scroll: { flex: 1 },
  content: { paddingBottom: 160 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream, gap: 12 },
  loadingText: { fontFamily: fonts.body, fontSize: 14, color: colors.textLight },
  dateHeader: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.text,
    textAlign: 'center',
    paddingTop: 4,
    paddingBottom: 8,
  },
  addBtn: {
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.green,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  addBtnText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.green,
  },
  historyTitle: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: colors.text,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 6,
  },
  histRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginBottom: 4,
  },
  histDate: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.text,
  },
  histGroup: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.green,
    textTransform: 'capitalize',
  },
  histRating: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMid,
    textTransform: 'capitalize',
  },
  histPainRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 4,
  },
  histDetail: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMid,
  },
  histNotes: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
    fontStyle: 'italic',
    marginTop: 4,
  },
  protocolTitle: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.orange,
    marginBottom: 4,
    letterSpacing: -0.3,
  },
  protocolHint: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
    marginBottom: 10,
    lineHeight: 18,
  },
  protocolItem: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMid,
    marginBottom: 4,
    lineHeight: 20,
  },
  protocolGuard: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textLight,
    marginTop: 6,
    lineHeight: 18,
  },
  emptyTitle: {
    fontFamily: fonts.heading,
    fontSize: 16,
    color: colors.green,
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  empty: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    paddingBottom: 12,
    lineHeight: 20,
  },
});
