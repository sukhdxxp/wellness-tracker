import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Slider } from '@/components/ui/Slider';
import { colors } from '@/config/theme';
import { AuDHDSymptomDef, AuDHDSymptomEntry } from '@/types';

interface Props {
  definition: AuDHDSymptomDef;
  entry: AuDHDSymptomEntry;
  onToggle: () => void;
  onSeverityChange: (val: number) => void;
  onNoteChange: (text: string) => void;
}

export function SymptomCard({ definition, entry, onToggle, onSeverityChange, onNoteChange }: Props) {
  return (
    <Card borderColor={colors.purple}>
      <View style={styles.header}>
        <Text style={styles.icon}>{definition.icon}</Text>
        <Text style={styles.title}>{definition.title}</Text>
      </View>
      <Text style={styles.description}>{definition.description}</Text>

      <TouchableOpacity
        style={[styles.toggle, entry.happened && styles.toggleActive]}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <Text style={[styles.toggleText, entry.happened && { color: '#ffffff' }]}>
          {entry.happened ? 'Happened today \u2713' : 'Happened today'}
        </Text>
      </TouchableOpacity>

      {entry.happened && (
        <View style={styles.details}>
          <Slider
            label="Severity"
            value={entry.severity}
            onValueChange={onSeverityChange}
            color={colors.purple}
          />
          <TextInput
            style={styles.noteInput}
            placeholder={definition.notePrompt}
            placeholderTextColor={colors.textLight}
            value={entry.note}
            onChangeText={onNoteChange}
          />
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  icon: {
    fontSize: 18,
  },
  title: {
    fontFamily: 'DMSans_700Bold',
    fontSize: 14,
    color: colors.purple,
  },
  description: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 11,
    color: colors.textLight,
    fontStyle: 'italic',
    marginBottom: 10,
  },
  toggle: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.purple,
  },
  toggleActive: {
    backgroundColor: colors.purple,
    borderColor: colors.purple,
  },
  toggleText: {
    fontFamily: 'DMSans_500Medium',
    fontSize: 12,
    color: colors.purple,
  },
  details: {
    marginTop: 12,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
    marginTop: 4,
  },
});
