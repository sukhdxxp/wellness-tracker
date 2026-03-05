import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { X } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { Slider } from '@/components/ui/Slider';
import { PillButton } from '@/components/ui/PillButton';
import { colors, fonts } from '@/config/theme';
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

export const ExerciseCard = React.memo(function ExerciseCard({ exercise, index, onChange, onRemove, exerciseNames }: Props) {
  const update = (field: keyof GymExercise, value: any) => {
    onChange({ ...exercise, [field]: value });
  };

  return (
    <Card style={styles.cardOverride}>
      <View style={styles.headerRow}>
        <View style={styles.numBadge}>
          <Text style={styles.exerciseNum}>{index + 1}</Text>
        </View>
        <TouchableOpacity onPress={onRemove} style={styles.removeBtn} activeOpacity={0.6} accessibilityRole="button" accessibilityLabel={`Remove exercise ${index + 1}`}>
          <X size={16} color={colors.red} strokeWidth={2} />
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

      <Text style={styles.doLabel}>Doability</Text>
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
});

const styles = StyleSheet.create({
  cardOverride: {
    backgroundColor: colors.greenLight,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  numBadge: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseNum: {
    fontFamily: fonts.heading,
    fontSize: 15,
    color: colors.white,
    letterSpacing: -0.5,
  },
  removeBtn: {
    padding: 12,
    minWidth: 44,
    minHeight: 44,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  nameInput: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 8,
    fontFamily: fonts.bodyMedium,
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
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.textMid,
    marginBottom: 4,
  },
  numInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    padding: 8,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    textAlign: 'center',
  },
  doLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
    marginTop: 6,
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
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
  },
});
