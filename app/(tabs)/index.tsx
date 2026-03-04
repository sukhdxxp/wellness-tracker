import React from 'react';
import { ScrollView, Text, TextInput, StyleSheet, View, ActivityIndicator } from 'react-native';
import { useToday } from '@/hooks/useToday';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { Card } from '@/components/ui/Card';
import { SaveButton } from '@/components/ui/SaveButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { StreakBar } from '@/components/today/StreakBar';
import { WinSelector } from '@/components/today/WinSelector';
import { RoutineTimeline } from '@/components/today/RoutineTimeline';
import { SupplementChecklist } from '@/components/today/SupplementChecklist';
import { SymptomSliders } from '@/components/today/SymptomSliders';
import { CravingsPills } from '@/components/today/CravingsPills';
import { NutritionCard } from '@/components/today/NutritionCard';
import { AchievementsCard } from '@/components/today/AchievementsCard';
import { RedDayProtocol } from '@/components/today/RedDayProtocol';
import { colors } from '@/config/theme';
import { formatDisplayDate } from '@/lib/dateUtils';

export default function TodayScreen() {
  const { day, streak, loading, save, setWin, toggleRoutine, toggleSupplement, setSlider, toggleCraving, toggleMeal, toggleProtein, setSugar, setTextField } = useToday();
  const { config } = useConfig();
  const { showToast } = useToast();

  const handleSave = async () => {
    await save();
    showToast('Saved!');
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.teal} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Header */}
      <Text style={styles.dateHeader}>{formatDisplayDate(new Date())}</Text>

      {/* Streak */}
      <StreakBar streak={streak} win={day.win} />

      {/* Win Selector */}
      <SectionHeader title="Today's Win" />
      <WinSelector win={day.win} onSelect={setWin} />

      {/* Routine Timeline */}
      <SectionHeader title="Daily Routine" />
      <RoutineTimeline blocks={config.routineBlocks} done={day.routineDone} onToggle={toggleRoutine} />

      {/* Supplements — hidden when empty */}
      {config.supplements.length > 0 && (
        <>
          <SectionHeader title="Supplements" />
          <Card>
            <SupplementChecklist supplements={config.supplements} done={day.suppsDone} onToggle={toggleSupplement} />
          </Card>
        </>
      )}

      {/* Symptom Sliders */}
      <SectionHeader title="How are you feeling?" />
      <Card>
        <SymptomSliders
          pain={day.pain}
          mood={day.mood}
          energy={day.energy}
          sleep={day.sleep}
          onChange={setSlider}
        />
      </Card>

      {/* Cravings */}
      <SectionHeader title="Cravings" />
      <Card>
        <CravingsPills
          options={config.cravingOptions}
          selected={day.cravings}
          onToggle={toggleCraving}
          notes={day.cravNotes}
          onNotesChange={(v) => setTextField('cravNotes', v)}
        />
      </Card>

      {/* Nutrition */}
      <SectionHeader title="Nutrition" />
      <Card>
        <NutritionCard
          proteinShakes={config.proteinShakes}
          proteinDone={day.proteinDone}
          onToggleProtein={toggleProtein}
          mealCheckboxes={config.mealCheckboxes}
          mealsDone={day.mealsDone}
          onToggleMeal={toggleMeal}
          sugar={day.sugar}
          onSetSugar={setSugar}
          foodNotes={day.foodNotes}
          onFoodNotesChange={(v) => setTextField('foodNotes', v)}
        />
      </Card>

      {/* Three Things */}
      <SectionHeader title="Three Things I Did Today" color={colors.orange} />
      <Card>
        <AchievementsCard
          done1={day.done1}
          done2={day.done2}
          done3={day.done3}
          onChange={setTextField}
        />
      </Card>

      {/* Notes */}
      <SectionHeader title="Notes & Observations" />
      <Card>
        <TextInput
          style={styles.notesInput}
          placeholder="Flare trigger? Pattern noticed? How did you feel overall..."
          placeholderTextColor={colors.textLight}
          value={day.notes}
          onChangeText={(v) => setTextField('notes', v)}
          multiline
          numberOfLines={3}
        />
      </Card>

      {/* Red Day Protocol */}
      <RedDayProtocol items={config.redDayProtocolItems} />

      {/* Save */}
      <SaveButton label="Save Today" onPress={handleSave} color={colors.teal} />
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
  notesInput: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
    minHeight: 60,
  },
});
