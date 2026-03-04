import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { PillButton } from '@/components/ui/PillButton';
import { Slider } from '@/components/ui/Slider';
import { colors } from '@/config/theme';
import { GymSession } from '@/types';

interface Props {
  session: GymSession;
  onChangeField: <K extends keyof GymSession>(field: K, value: GymSession[K]) => void;
}

const MUSCLE_GROUPS: { value: GymSession['muscleGroup']; label: string }[] = [
  { value: 'push', label: 'Push' },
  { value: 'pull', label: 'Pull' },
  { value: 'lower', label: 'Lower' },
  { value: 'upper', label: 'Upper' },
  { value: 'fullbody', label: 'Full Body' },
  { value: 'rest', label: 'Rest' },
];

const RATINGS: { value: GymSession['sessionRating']; label: string; color: string }[] = [
  { value: 'crushed', label: 'Crushed it', color: colors.teal },
  { value: 'good', label: 'Good', color: colors.tealMid },
  { value: 'modified', label: 'Modified', color: colors.orange },
  { value: 'skipped', label: 'Skipped', color: colors.red },
];

export function SessionHeader({ session, onChangeField }: Props) {
  return (
    <View>
      <Text style={styles.label}>MUSCLE GROUP</Text>
      <View style={styles.pillRow}>
        {MUSCLE_GROUPS.map(mg => (
          <PillButton
            key={mg.value}
            label={mg.label}
            selected={session.muscleGroup === mg.value}
            onPress={() => onChangeField('muscleGroup', mg.value)}
            activeBg={colors.green}
          />
        ))}
      </View>

      <Text style={styles.label}>SESSION RATING</Text>
      <View style={styles.pillRow}>
        {RATINGS.map(r => (
          <PillButton
            key={r.value}
            label={r.label}
            selected={session.sessionRating === r.value}
            onPress={() => onChangeField('sessionRating', r.value)}
            activeBg={r.color}
          />
        ))}
      </View>

      <Slider label="Pain Before" value={session.painBefore} onValueChange={(v) => onChangeField('painBefore', v)} color={colors.orange} />
      <Slider label="Pain After" value={session.painAfter} onValueChange={(v) => onChangeField('painAfter', v)} color={colors.red} />
      <Slider label="Energy Before" value={session.energyBefore} onValueChange={(v) => onChangeField('energyBefore', v)} color={colors.teal} />

      <TextInput
        style={styles.notesInput}
        placeholder="Session notes..."
        placeholderTextColor={colors.textLight}
        value={session.notes}
        onChangeText={(v) => onChangeField('notes', v)}
        multiline
      />
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: colors.textLight,
    marginTop: 12,
    marginBottom: 6,
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  notesInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
    minHeight: 50,
    marginTop: 8,
  },
});
