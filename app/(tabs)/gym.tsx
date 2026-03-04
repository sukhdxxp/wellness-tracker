import React, { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useGym } from '@/hooks/useGym';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { SaveButton } from '@/components/ui/SaveButton';
import { PillTabs } from '@/components/ui/PillTabs';
import { SessionHeader } from '@/components/gym/SessionHeader';
import { ExerciseCard } from '@/components/gym/ExerciseCard';
import { colors } from '@/config/theme';
import { formatDisplayDate, keyToDate, formatShortDate } from '@/lib/dateUtils';

const TABS = [
  { key: 'session', label: "Today's Session" },
  { key: 'history', label: 'History' },
];

export default function GymScreen() {
  const [view, setView] = useState('session');
  const { session, allSessions, loading, save, setSessionField, addExercise, updateExercise, removeExercise } = useGym();
  const { config } = useConfig();
  const { showToast } = useToast();

  const handleSave = async () => {
    await save();
    showToast('Gym session saved!');
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.green} />
      </View>
    );
  }

  // Get exercise names for the current muscle group
  const muscleGroup = session.muscleGroup;
  const exerciseNames = muscleGroup === 'push' || muscleGroup === 'pull' || muscleGroup === 'lower'
    ? config.exerciseLibrary[muscleGroup]
    : [...config.exerciseLibrary.push, ...config.exerciseLibrary.pull, ...config.exerciseLibrary.lower];

  // Sort sessions by date for history
  const sessionList = Object.entries(allSessions)
    .sort(([a], [b]) => b.localeCompare(a))
    .slice(0, 10);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <PillTabs tabs={TABS} activeKey={view} onSelect={setView} activeColor={colors.green} />

      {view === 'session' ? (
        <>
          <Text style={styles.dateHeader}>{formatDisplayDate(new Date())}</Text>
          <Card>
            <SessionHeader session={session} onChangeField={setSessionField} />
          </Card>

          {/* Modified Session Protocol */}
          {(session.painBefore >= 6 || session.energyBefore <= 3) && (
            <Card borderColor={colors.orange}>
              <Text style={styles.protocolTitle}>Modified Session Protocol</Text>
              <Text style={styles.protocolItem}>1. 10 min treadmill walk, gentle pace</Text>
              <Text style={styles.protocolItem}>2. 2 x 15 leg press at 50% weight</Text>
              <Text style={styles.protocolItem}>3. 2 x 15 lat pulldown at 50% weight</Text>
              <Text style={styles.protocolItem}>4. Leave \u2014 log as "Modified"</Text>
              <Text style={[styles.protocolItem, { color: colors.red }]}>Do not attempt: overhead pressing, loaded spinal flexion, heavy compounds</Text>
            </Card>
          )}

          {session.exercises.map((ex, i) => (
            <ExerciseCard
              key={i}
              exercise={ex}
              index={i}
              onChange={(updated) => updateExercise(i, updated)}
              onRemove={() => removeExercise(i)}
              exerciseNames={exerciseNames}
            />
          ))}

          <TouchableOpacity style={styles.addBtn} onPress={addExercise} activeOpacity={0.7}>
            <Text style={styles.addBtnText}>+ Add Exercise</Text>
          </TouchableOpacity>

          <SaveButton label="Save Session" onPress={handleSave} color={colors.green} />
        </>
      ) : (
        <>
          <Text style={styles.historyTitle}>Session History</Text>
          {sessionList.length === 0 ? (
            <Card>
              <Text style={styles.empty}>No sessions recorded yet.</Text>
            </Card>
          ) : (
            sessionList.map(([dateKey, s]) => (
              <Card key={dateKey}>
                <View style={styles.histRow}>
                  <Text style={styles.histDate}>{formatShortDate(keyToDate(dateKey))}</Text>
                  <Text style={styles.histGroup}>{s.muscleGroup}</Text>
                  <Text style={styles.histRating}>{s.sessionRating}</Text>
                </View>
                <Text style={styles.histDetail}>
                  {s.exercises.length} exercises \u00b7 Pain {s.painBefore}\u2192{s.painAfter}
                </Text>
                {s.notes ? <Text style={styles.histNotes}>{s.notes}</Text> : null}
              </Card>
            ))
          )}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 40 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream },
  dateHeader: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 20,
    color: colors.text,
    textAlign: 'center',
    paddingTop: 4,
    paddingBottom: 8,
  },
  addBtn: {
    marginHorizontal: 14,
    marginTop: 10,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.green,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  addBtnText: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.green,
  },
  historyTitle: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 18,
    color: colors.text,
    marginHorizontal: 14,
    marginTop: 8,
    marginBottom: 4,
  },
  histRow: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
    marginBottom: 4,
  },
  histDate: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.text,
  },
  histGroup: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.green,
    textTransform: 'capitalize',
  },
  histRating: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textMid,
    textTransform: 'capitalize',
  },
  histDetail: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textMid,
  },
  histNotes: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textLight,
    fontStyle: 'italic',
    marginTop: 4,
  },
  protocolTitle: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 13,
    color: colors.orange,
    marginBottom: 8,
  },
  protocolItem: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textMid,
    marginBottom: 3,
  },
  empty: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
