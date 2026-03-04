import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Slider } from '@/components/ui/Slider';
import { PillButton } from '@/components/ui/PillButton';
import { colors } from '@/config/theme';
import { GymExercise } from '@/types';

interface Props {
  exercise: GymExercise;
  index: number;
  onChange: (updated: GymExercise) => void;
  onRemove: () => void;
  exerciseNames: string[];
}

const DOABILITY: { value: GymExercise['doability']; label: string }[] = [
  { value: 'easy', label: 'Easy' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'hard', label: 'Hard' },
  { value: 'toomuch', label: 'Too much' },
  { value: 'skipped', label: 'Skipped' },
];

export function ExerciseCard({ exercise, index, onChange, onRemove, exerciseNames }: Props) {
  const update = (field: keyof GymExercise, value: any) => {
    onChange({ ...exercise, [field]: value });
  };

  return (
    <Card borderColor={colors.green}>
      <View style={styles.headerRow}>
        <Text style={styles.exerciseNum}>#{index + 1}</Text>
        <TouchableOpacity onPress={onRemove}>
          <Text style={styles.remove}>{'\u2715'}</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.nameInput}
        placeholder="Exercise name..."
        placeholderTextColor={colors.textLight}
        value={exercise.name}
        onChangeText={(v) => update('name', v)}
      />

      <View style={styles.numRow}>
        <View style={styles.numField}>
          <Text style={styles.numLabel}>Sets</Text>
          <TextInput
            style={styles.numInput}
            keyboardType="number-pad"
            value={String(exercise.sets)}
            onChangeText={(v) => update('sets', parseInt(v) || 0)}
          />
        </View>
        <View style={styles.numField}>
          <Text style={styles.numLabel}>Reps</Text>
          <TextInput
            style={styles.numInput}
            value={exercise.reps}
            onChangeText={(v) => update('reps', v)}
          />
        </View>
        <View style={styles.numField}>
          <Text style={styles.numLabel}>Weight (kg)</Text>
          <TextInput
            style={styles.numInput}
            keyboardType="decimal-pad"
            value={exercise.weightKg != null ? String(exercise.weightKg) : ''}
            onChangeText={(v) => update('weightKg', v ? parseFloat(v) || undefined : undefined)}
          />
        </View>
      </View>

      <Slider label="Pain during" value={exercise.pain} onValueChange={(v) => update('pain', v)} color={colors.red} min={0} />

      <Text style={styles.doLabel}>DOABILITY</Text>
      <View style={styles.doRow}>
        {DOABILITY.map(d => (
          <PillButton
            key={d.value}
            label={d.label}
            selected={exercise.doability === d.value}
            onPress={() => update('doability', d.value)}
            activeBg={colors.green}
          />
        ))}
      </View>

      <TextInput
        style={styles.noteInput}
        placeholder="Notes (modified, pain location, etc.)..."
        placeholderTextColor={colors.textLight}
        value={exercise.note}
        onChangeText={(v) => update('note', v)}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  exerciseNum: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 12,
    color: colors.green,
  },
  remove: {
    fontSize: 16,
    color: colors.red,
    padding: 4,
  },
  nameInput: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 8,
    fontFamily: 'DMSans_500Medium',
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
  },
  numRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  numField: {
    flex: 1,
  },
  numLabel: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 10,
    color: colors.textLight,
    marginBottom: 4,
  },
  numInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: 8,
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.text,
    textAlign: 'center',
  },
  doLabel: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: colors.textLight,
    marginTop: 4,
    marginBottom: 6,
  },
  doRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
  },
});
