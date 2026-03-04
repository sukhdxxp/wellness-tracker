import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';
import { colors } from '@/config/theme';

interface Props {
  done1: string;
  done2: string;
  done3: string;
  onChange: (field: 'done1' | 'done2' | 'done3', value: string) => void;
}

export function AchievementsCard({ done1, done2, done3, onChange }: Props) {
  const items = [
    { num: '1', field: 'done1' as const, value: done1 },
    { num: '2', field: 'done2' as const, value: done2 },
    { num: '3', field: 'done3' as const, value: done3 },
  ];

  return (
    <View style={styles.container}>
      {items.map(item => (
        <View key={item.field} style={styles.row}>
          <Text style={styles.number}>{item.num}</Text>
          <TextInput
            style={styles.input}
            placeholder="Something you did today..."
            placeholderTextColor={colors.textLight}
            value={item.value}
            onChangeText={(v) => onChange(item.field, v)}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  number: {
    fontFamily: 'DMSerifDisplay_400Regular',
    fontSize: 22,
    color: colors.orange,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 8,
    fontFamily: 'DMSans_400Regular',
    fontSize: 13,
    color: colors.text,
  },
});
