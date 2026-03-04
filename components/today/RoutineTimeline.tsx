import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '@/config/theme';
import { RoutineBlock } from '@/types';

interface Props {
  blocks: RoutineBlock[];
  done: number[];
  onToggle: (index: number) => void;
}

export function RoutineTimeline({ blocks, done, onToggle }: Props) {
  return (
    <View style={styles.container}>
      {blocks.map((block, i) => {
        const isDone = done.includes(block.index);
        const isLast = i === blocks.length - 1;
        return (
          <TouchableOpacity key={block.index} style={styles.row} onPress={() => onToggle(block.index)} activeOpacity={0.7}>
            <Text style={styles.time}>{block.time}</Text>
            <View style={styles.dotCol}>
              <View style={[styles.dot, isDone && { backgroundColor: colors.teal, borderColor: colors.teal }]} />
              {!isLast && <View style={[styles.line, isDone && { backgroundColor: colors.teal }]} />}
            </View>
            <View style={[styles.label, isDone && { backgroundColor: colors.tealLight, borderColor: 'rgba(26,122,122,0.2)' }]}>
              <Text style={[styles.labelText, isDone && { color: colors.tealDark }]}>{block.label}</Text>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 14,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 40,
  },
  time: {
    width: 55,
    textAlign: 'right',
    fontFamily: 'DMSans_400Regular',
    fontSize: 10,
    color: colors.textLight,
    paddingTop: 10,
    paddingRight: 8,
  },
  dotCol: {
    alignItems: 'center',
    width: 20,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.white,
    marginTop: 8,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    minHeight: 20,
  },
  label: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 9,
    paddingHorizontal: 11,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
    marginBottom: 4,
  },
  labelText: {
    fontFamily: 'DMSans_400Regular',
    fontSize: 12,
    color: colors.text,
  },
});
