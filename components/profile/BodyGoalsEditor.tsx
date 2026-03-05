import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, fonts } from '@/config/theme';

interface BodyBaseline {
  startWeight: number;
  bodyFat: number;
  muscleMass: number;
  targetWeight: number;
  targetBodyFat: number;
}

interface FieldDef {
  key: keyof BodyBaseline;
  label: string;
  unit: string;
}

const FIELDS: FieldDef[] = [
  { key: 'startWeight', label: 'Current Weight', unit: 'kg' },
  { key: 'bodyFat', label: 'Body Fat', unit: '%' },
  { key: 'targetWeight', label: 'Target Weight', unit: 'kg' },
  { key: 'targetBodyFat', label: 'Target Body Fat', unit: '%' },
];

interface Props {
  baseline: BodyBaseline;
  onChange: (updated: BodyBaseline) => void;
}

export function BodyGoalsEditor({ baseline, onChange }: Props) {
  const handleChange = (key: keyof BodyBaseline, text: string) => {
    const num = parseFloat(text);
    onChange({ ...baseline, [key]: isNaN(num) ? 0 : num });
  };

  return (
    <Card>
      <View style={styles.grid}>
        {FIELDS.map(f => (
          <View key={f.key} style={styles.field}>
            <Text style={styles.label}>{f.label}</Text>
            <View style={styles.inputRow}>
              <TextInput
                style={styles.input}
                keyboardType="decimal-pad"
                placeholder="—"
                placeholderTextColor={colors.textLight}
                value={baseline[f.key] ? String(baseline[f.key]) : ''}
                onChangeText={(text) => handleChange(f.key, text)}
              />
              <Text style={styles.unit}>{f.unit}</Text>
            </View>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  field: {
    flexBasis: '45%',
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 120,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 10,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
  },
  unit: {
    flexShrink: 0,
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
  },
});
