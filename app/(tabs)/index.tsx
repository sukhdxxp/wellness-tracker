import React, { useCallback, useState } from 'react';
import { ScrollView, Text, TextInput, StyleSheet, View, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react-native';
import { useToday } from '@/hooks/useToday';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { StickyActionBar } from '@/components/ui/StickyActionBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TabErrorBoundary } from '@/components/ui/ErrorBoundary';
import { StreakBar } from '@/components/today/StreakBar';
import { WinSelector } from '@/components/today/WinSelector';
import { RoutineTimeline } from '@/components/today/RoutineTimeline';
import { SupplementChecklist } from '@/components/today/SupplementChecklist';
import { SymptomSliders } from '@/components/today/SymptomSliders';
import { CravingsPills } from '@/components/today/CravingsPills';
import { NutritionCard } from '@/components/today/NutritionCard';
import { AchievementsCard } from '@/components/today/AchievementsCard';
import { RedDayProtocol } from '@/components/today/RedDayProtocol';
import { colors, fonts } from '@/config/theme';
import { formatDisplayDate, getGreeting, pickRandom, todayKey, dateToKey, keyToDate } from '@/lib/dateUtils';

function shiftDate(dateKey: string, days: number): string {
  const d = keyToDate(dateKey);
  d.setDate(d.getDate() + days);
  return dateToKey(d);
}

function HomeScreenContent() {
  const [viewingKey, setViewingKey] = useState(todayKey());
  const { day, streak, loading, dirty, isToday, save, reload, setWin, toggleRoutine, toggleSupplement, setSlider, toggleCraving, toggleMeal, toggleProtein, setSugar, setTextField } = useToday(viewingKey);

  useFocusEffect(useCallback(() => { reload(); }, [reload]));
  const { config } = useConfig();
  const { showToast } = useToast();

  const viewingDate = keyToDate(viewingKey);
  const isFuture = keyToDate(shiftDate(viewingKey, 1)).getTime() > keyToDate(todayKey()).getTime();
  const canGoForward = viewingDate.getTime() < keyToDate(todayKey()).getTime();

  const goBack = () => setViewingKey(shiftDate(viewingKey, -1));
  const goForward = () => { if (canGoForward) setViewingKey(shiftDate(viewingKey, 1)); };
  const goToToday = () => setViewingKey(todayKey());

  const handleSave = async () => {
    await save();
    const msgs = [
      'Logged. You showed up today.',
      'Saved. That counts for something.',
      'Noted. Every entry matters.',
      'Done. Your future self will thank you.',
    ];
    showToast(pickRandom(msgs));
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.teal} />
        <Text style={styles.loadingText}>Getting your day ready...</Text>
      </View>
    );
  }

  const routineDoneCount = day.routineDone.length;
  const routineTotal = config.routineBlocks.length;
  const routineAllDone = routineTotal > 0 && routineDoneCount === routineTotal;
  const routineProgress = routineTotal > 0
    ? routineAllDone ? 'All done' : `${routineDoneCount} of ${routineTotal}`
    : undefined;

  const readOnly = !isToday;
  const noOp = () => {};

  return (
    <View style={styles.screen}>
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      {/* Header with date nav */}
      {isToday && <Text style={styles.greeting}>{getGreeting()}</Text>}
      <View style={styles.dateNav}>
        <TouchableOpacity onPress={goBack} style={styles.chevronBtn} activeOpacity={0.6} accessibilityRole="button" accessibilityLabel="Previous day">
          <ChevronLeft size={24} color={colors.text} strokeWidth={2} />
        </TouchableOpacity>
        <TouchableOpacity onPress={isToday ? undefined : goToToday} disabled={isToday} activeOpacity={0.6} accessibilityRole="button" accessibilityLabel={isToday ? formatDisplayDate(viewingDate) : 'Return to today'}>
          <Text style={styles.dateHeader}>{formatDisplayDate(viewingDate)}</Text>
          {!isToday && <Text style={styles.tapToReturn}>Tap to return to today</Text>}
        </TouchableOpacity>
        <TouchableOpacity onPress={goForward} style={styles.chevronBtn} activeOpacity={0.6} disabled={!canGoForward} accessibilityRole="button" accessibilityLabel="Next day" accessibilityState={{ disabled: !canGoForward }}>
          <ChevronRight size={24} color={canGoForward ? colors.text : colors.border} strokeWidth={2} />
        </TouchableOpacity>
      </View>

      {readOnly && (
        <View style={styles.readOnlyBanner}>
          <Text style={styles.readOnlyText}>Viewing a past entry</Text>
        </View>
      )}

      <View style={readOnly ? styles.readOnlyContent : undefined} pointerEvents={readOnly ? 'none' : 'auto'}>
      {/* Streak -- only on today */}
      {isToday && <StreakBar streak={streak} win={day.win} />}

      {/* Win Selector */}
      <SectionHeader title={isToday ? "Today's Win" : 'Win'} />
      <WinSelector win={day.win} onSelect={readOnly ? noOp : setWin} />

      {/* Routine Timeline */}
      <SectionHeader title="Daily Routine" subtitle={routineProgress} />
      <RoutineTimeline blocks={config.routineBlocks} done={day.routineDone} onToggle={readOnly ? noOp : toggleRoutine} />
      {routineAllDone && (
        <View style={styles.routineCelebration}>
          <Sparkles size={14} color={colors.teal} strokeWidth={2} />
          <Text style={styles.routineCelebrationText}>Every step, done. That takes real effort.</Text>
        </View>
      )}

      {/* Symptom Sliders */}
      <SectionHeader title="How are you feeling?" />
      <Card variant="tinted" delay={50}>
        <SymptomSliders
          pain={day.pain}
          mood={day.mood}
          energy={day.energy}
          sleep={day.sleep}
          onChange={readOnly ? noOp : setSlider}
        />
      </Card>

      {/* Supplements */}
      {config.supplements.length > 0 && (
        <>
          <SectionHeader title="Supplements" secondary />
          <Card variant="light">
            <SupplementChecklist supplements={config.supplements} done={day.suppsDone} onToggle={readOnly ? noOp : toggleSupplement} />
          </Card>
        </>
      )}

      {/* Cravings */}
      <SectionHeader title="Cravings" secondary />
      <Card variant="light">
        <CravingsPills
          options={config.cravingOptions}
          selected={day.cravings}
          onToggle={readOnly ? noOp : toggleCraving}
          notes={day.cravNotes}
          onNotesChange={readOnly ? noOp : (v) => setTextField('cravNotes', v)}
        />
      </Card>

      {/* Nutrition */}
      <SectionHeader title="Nutrition" secondary />
      <Card variant="light">
        <NutritionCard
          proteinShakes={config.proteinShakes}
          proteinDone={day.proteinDone}
          onToggleProtein={readOnly ? noOp : toggleProtein}
          mealCheckboxes={config.mealCheckboxes}
          mealsDone={day.mealsDone}
          onToggleMeal={readOnly ? noOp : toggleMeal}
          sugar={day.sugar}
          onSetSugar={readOnly ? noOp : setSugar}
          foodNotes={day.foodNotes}
          onFoodNotesChange={readOnly ? noOp : (v) => setTextField('foodNotes', v)}
        />
      </Card>

      {/* Achievements */}
      <View style={styles.achievementsSection}>
        <Text style={styles.achievementsTitle}>Three things you showed up for</Text>
        <AchievementsCard
          done1={day.done1}
          done2={day.done2}
          done3={day.done3}
          onChange={readOnly ? noOp : setTextField}
        />
      </View>

      {/* Notes */}
      <View style={styles.notesSection}>
        <TextInput
          style={styles.notesInput}
          placeholder={readOnly ? '' : 'Flare trigger? Pattern noticed? How did you feel overall...'}
          placeholderTextColor={colors.textLight}
          value={day.notes}
          onChangeText={readOnly ? noOp : (v) => setTextField('notes', v)}
          multiline
          numberOfLines={3}
          editable={!readOnly}
        />
      </View>

      {/* Red Day Protocol -- today only */}
      {isToday && <RedDayProtocol items={config.redDayProtocolItems} />}
      </View>
    </ScrollView>
    <StickyActionBar label="Save Today" onPress={handleSave} color={colors.teal} visible={dirty} />
    </View>
  );
}

export default function HomeScreen() {
  return (
    <TabErrorBoundary fallbackTitle="Could not load your day">
      <HomeScreenContent />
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
  greeting: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    paddingTop: 16,
    letterSpacing: 0.1,
  },
  dateNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 8,
  },
  chevronBtn: {
    padding: 8,
  },
  dateHeader: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  tapToReturn: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.teal,
    textAlign: 'center',
    marginTop: 2,
  },
  readOnlyContent: {
    opacity: 0.55,
  },
  readOnlyBanner: {
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 4,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: colors.warmGray,
    borderRadius: 8,
    alignItems: 'center',
  },
  readOnlyText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
  },
  routineCelebration: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: 24,
    marginTop: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.tealLight,
    borderRadius: 10,
  },
  routineCelebrationText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.teal,
    flex: 1,
  },
  achievementsSection: {
    marginHorizontal: 16,
    marginTop: 28,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  achievementsTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    color: colors.amber,
    marginBottom: 14,
    letterSpacing: -0.5,
  },
  notesSection: {
    marginHorizontal: 16,
    marginTop: 16,
  },
  notesInput: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 10,
    lineHeight: 22,
  },
});
