import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { ChevronUp, ChevronDown, X } from 'lucide-react-native';
import { Card } from '@/components/ui/Card';
import { colors, fonts, spacing } from '@/config/theme';
import { RoutineBlock } from '@/types';

interface Props {
  blocks: RoutineBlock[];
  onChange: (blocks: RoutineBlock[]) => void;
}

export function RoutineEditor({ blocks, onChange }: Props) {
  const [newTime, setNewTime] = useState('');
  const [newLabel, setNewLabel] = useState('');

  const handleAdd = () => {
    const time = newTime.trim();
    const label = newLabel.trim();
    if (!label) return;
    const updated = [
      ...blocks,
      { index: blocks.length, time: time || '—', label },
    ];
    onChange(reindex(updated));
    setNewTime('');
    setNewLabel('');
  };

  const handleRemove = (index: number) => {
    const updated = blocks.filter(b => b.index !== index);
    onChange(reindex(updated));
  };

  const handleMoveUp = (index: number) => {
    const pos = blocks.findIndex(b => b.index === index);
    if (pos <= 0) return;
    const updated = [...blocks];
    [updated[pos - 1], updated[pos]] = [updated[pos], updated[pos - 1]];
    onChange(reindex(updated));
  };

  const handleMoveDown = (index: number) => {
    const pos = blocks.findIndex(b => b.index === index);
    if (pos >= blocks.length - 1) return;
    const updated = [...blocks];
    [updated[pos], updated[pos + 1]] = [updated[pos + 1], updated[pos]];
    onChange(reindex(updated));
  };

  return (
    <Card>
      {blocks.map((block, i) => (
        <View key={block.index} style={styles.row}>
          <View style={styles.blockInfo}>
            <Text style={styles.time}>{block.time}</Text>
            <Text style={styles.label} numberOfLines={1}>{block.label}</Text>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => handleMoveUp(block.index)} disabled={i === 0} activeOpacity={0.6} style={[styles.actionBtn, i === 0 && styles.disabled]} accessibilityRole="button" accessibilityLabel={`Move ${block.label} up`} accessibilityState={{ disabled: i === 0 }}>
              <ChevronUp size={18} color={colors.textMid} strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleMoveDown(block.index)} disabled={i === blocks.length - 1} activeOpacity={0.6} style={[styles.actionBtn, i === blocks.length - 1 && styles.disabled]} accessibilityRole="button" accessibilityLabel={`Move ${block.label} down`} accessibilityState={{ disabled: i === blocks.length - 1 }}>
              <ChevronDown size={18} color={colors.textMid} strokeWidth={2} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleRemove(block.index)} activeOpacity={0.6} style={styles.actionBtn} accessibilityRole="button" accessibilityLabel={`Remove ${block.label}`}>
              <X size={16} color={colors.red} strokeWidth={2} />
            </TouchableOpacity>
          </View>
        </View>
      ))}

      <View style={styles.addRow}>
        <TextInput
          style={[styles.input, styles.timeInput]}
          placeholder="Time"
          placeholderTextColor={colors.textLight}
          value={newTime}
          onChangeText={setNewTime}
        />
        <TextInput
          style={[styles.input, styles.labelInput]}
          placeholder="Activity label"
          placeholderTextColor={colors.textLight}
          value={newLabel}
          onChangeText={setNewLabel}
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel="Add routine block">
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

function reindex(blocks: RoutineBlock[]): RoutineBlock[] {
  return blocks.map((b, i) => ({ ...b, index: i }));
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  blockInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  time: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
    minWidth: 50,
  },
  label: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: 4,
    alignItems: 'center',
  },
  actionBtn: {
    padding: 8,
    minWidth: 32,
    minHeight: 32,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  disabled: {
    opacity: 0.25,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
  input: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  timeInput: {
    width: 65,
  },
  labelInput: {
    flex: 1,
  },
  addBtn: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 22,
  },
});
