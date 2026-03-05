import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { PillButton } from '@/components/ui/PillButton';
import { Slider } from '@/components/ui/Slider';
import { colors, fonts } from '@/config/theme';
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

export const SessionHeader = React.memo(function SessionHeader({ session, onChangeField }: Props) {
  return (
    <View>
      <Text style={styles.label}>Muscle Group</Text>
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

      <Text style={styles.label}>Session Rating</Text>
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
});

const styles = StyleSheet.create({
  label: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.textMid,
    marginTop: 16,
    marginBottom: 8,
    letterSpacing: -0.2,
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
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    minHeight: 50,
    marginTop: 8,
  },
});
