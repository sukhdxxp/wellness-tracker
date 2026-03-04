import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { PillButton } from '@/components/ui/PillButton';
import { colors } from '@/config/theme';

interface Props {
  options: string[];
  selected: string[];
  onToggle: (label: string) => void;
  notes: string;
  onNotesChange: (text: string) => void;
}

export function CravingsPills({ options, selected, onToggle, notes, onNotesChange }: Props) {
  return (
    <View>
      <View style={styles.pills}>
        {options.map(opt => (
          <PillButton
            key={opt}
            label={opt}
            selected={selected.includes(opt)}
            onPress={() => onToggle(opt)}
            activeBg={colors.orange}
          />
        ))}
      </View>
      <TextInput
        style={styles.input}
        placeholder="Craving notes / triggers..."
        placeholderTextColor={colors.textLight}
        value={notes}
        onChangeText={onNotesChange}
        multiline
        numberOfLines={2}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  pills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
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
  },
});
