import React from 'react';
import { View, TouchableOpacity, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '@/config/theme';

interface Props {
  proteinShakes: { label: string; time: string }[];
  proteinDone: number[];
  onToggleProtein: (index: number) => void;
  mealCheckboxes: string[];
  mealsDone: string[];
  onToggleMeal: (label: string) => void;
  sugar: string;
  onSetSugar: (val: any) => void;
  foodNotes: string;
  onFoodNotesChange: (text: string) => void;
}

const SUGAR_OPTIONS: { label: string; color: string }[] = [
  { label: 'None', color: colors.teal },
  { label: 'Small', color: colors.yellow },
  { label: 'Moderate', color: colors.orange },
  { label: 'High', color: colors.red },
];

export function NutritionCard({ proteinShakes, proteinDone, onToggleProtein, mealCheckboxes, mealsDone, onToggleMeal, sugar, onSetSugar, foodNotes, onFoodNotesChange }: Props) {
  return (
    <View>
      {/* Protein Shakes */}
      <Text style={styles.subheading}>PROTEIN SHAKES</Text>
      <View style={styles.shakeRow}>
        {proteinShakes.map((shake, i) => {
          const done = proteinDone.includes(i);
          return (
            <TouchableOpacity
              key={i}
              style={[styles.shakeTile, done && { backgroundColor: colors.tealLight, borderColor: colors.teal }]}
              onPress={() => onToggleProtein(i)}
              activeOpacity={0.7}
            >
              <Text style={[styles.shakeLabel, done && { color: colors.tealDark }]}>{shake.label}</Text>
              <Text style={[styles.shakeTime, done && { color: colors.teal }]}>{shake.time}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Meals */}
      <Text style={styles.subheading}>MEALS</Text>
      <View style={styles.mealsGrid}>
        {mealCheckboxes.map(label => {
          const done = mealsDone.includes(label);
          return (
            <TouchableOpacity
              key={label}
              style={[styles.mealItem, done && { backgroundColor: colors.orangeLight, borderColor: 'rgba(192,98,42,0.2)' }]}
              onPress={() => onToggleMeal(label)}
              activeOpacity={0.7}
            >
              <Text style={[styles.mealCheck, done && { color: colors.orange }]}>{done ? '✓' : '○'}</Text>
              <Text style={[styles.mealText, done && { color: colors.orange }]}>{label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Sugar Intake */}
      <Text style={styles.subheading}>SUGAR INTAKE</Text>
      <View style={styles.sugarRow}>
        {SUGAR_OPTIONS.map(opt => {
          const active = sugar === opt.label;
          return (
            <TouchableOpacity
              key={opt.label}
              style={[styles.sugarBtn, active && { backgroundColor: opt.color, borderColor: opt.color }]}
              onPress={() => onSetSugar(opt.label)}
              activeOpacity={0.7}
            >
              <Text style={[styles.sugarText, active && { color: '#ffffff' }]}>{opt.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Food Notes */}
      <TextInput
        style={styles.input}
        placeholder="Food notes..."
        placeholderTextColor={colors.textLight}
        value={foodNotes}
        onChangeText={onFoodNotesChange}
        multiline
        numberOfLines={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  subheading: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: colors.textLight,
    marginTop: 12,
    marginBottom: 6,
  },
  shakeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  shakeTile: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
  },
  shakeLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 11,
    color: colors.text,
  },
  shakeTime: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textLight,
    marginTop: 2,
  },
  mealsGrid: {
    gap: 6,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(192,98,42,0.2)',
    gap: 8,
  },
  mealCheck: {
    fontSize: 14,
    color: colors.textLight,
  },
  mealText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
  },
  sugarRow: {
    flexDirection: 'row',
    gap: 6,
  },
  sugarBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  sugarText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 11,
    color: colors.textMid,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
    minHeight: 50,
    marginTop: 10,
  },
});
