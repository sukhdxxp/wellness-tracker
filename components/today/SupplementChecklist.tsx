import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '@/config/theme';

interface Props {
  supplements: string[];
  done: string[];
  onToggle: (name: string) => void;
}

export function SupplementChecklist({ supplements, done, onToggle }: Props) {
  return (
    <View style={styles.container}>
      {supplements.map(name => {
        const checked = done.includes(name);
        return (
          <TouchableOpacity
            key={name}
            style={[styles.item, checked && styles.checked]}
            onPress={() => onToggle(name)}
            activeOpacity={0.7}
          >
            <Text style={[styles.check, checked && { color: colors.teal }]}>{checked ? '✓' : '○'}</Text>
            <Text style={[styles.text, checked && { color: colors.tealDark }]}>{name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: 'rgba(26,122,122,0.2)',
    gap: 8,
  },
  checked: {
    backgroundColor: colors.tealLight,
  },
  check: {
    fontSize: 14,
    color: colors.textLight,
  },
  text: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
  },
});
