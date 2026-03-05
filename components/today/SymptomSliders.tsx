import React from 'react';
import { View } from 'react-native';
import { Slider } from '@/components/ui/Slider';
import { colors } from '@/config/theme';

interface Props {
  pain: number;
  mood: number;
  energy: number;
  sleep: number;
  onChange: (field: 'pain' | 'mood' | 'energy' | 'sleep', value: number) => void;
}

export const SymptomSliders = React.memo(function SymptomSliders({ pain, mood, energy, sleep, onChange }: Props) {
  return (
    <View>
      <Slider label="Pain" value={pain} onValueChange={(v) => onChange('pain', v)} color={colors.orange} />
      <Slider label="Mood" value={mood} onValueChange={(v) => onChange('mood', v)} color={colors.teal} />
      <Slider label="Energy" value={energy} onValueChange={(v) => onChange('energy', v)} color={colors.tealMid} />
      <Slider label="Sleep" value={sleep} onValueChange={(v) => onChange('sleep', v)} color={colors.teal} />
    </View>
  );
});
