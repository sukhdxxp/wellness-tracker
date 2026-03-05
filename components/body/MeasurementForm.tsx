import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, fonts } from '@/config/theme';
import { MeasurementEntry } from '@/types';

interface FieldDef {
  key: keyof MeasurementEntry;
  label: string;
  unit: string;
  step: string;
}

const FIELDS: FieldDef[] = [
  { key: 'weight', label: 'Weight', unit: 'kg', step: '0.1' },
  { key: 'bf', label: 'Body Fat', unit: '%', step: '0.1' },
  { key: 'muscle', label: 'Muscle', unit: 'kg', step: '0.1' },
  { key: 'waist', label: 'Waist', unit: 'cm', step: '0.5' },
  { key: 'hip', label: 'Hip', unit: 'cm', step: '0.5' },
  { key: 'chest', label: 'Chest', unit: 'cm', step: '0.5' },
  { key: 'thl', label: 'Left Thigh', unit: 'cm', step: '0.5' },
  { key: 'thr', label: 'Right Thigh', unit: 'cm', step: '0.5' },
];

interface Props {
  values: Partial<MeasurementEntry>;
  onChange: (field: keyof MeasurementEntry, value: number | undefined) => void;
}

export function MeasurementForm({ values, onChange }: Props) {
  return (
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
              value={values[f.key] != null ? String(values[f.key]) : ''}
              onChangeText={(v) => {
                const num = parseFloat(v);
                onChange(f.key, isNaN(num) ? undefined : num);
              }}
            />
            <Text style={styles.unit}>{f.unit}</Text>
          </View>
        </View>
      ))}
    </View>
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
