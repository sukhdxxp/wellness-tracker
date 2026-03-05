import React, { useRef, useCallback, useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Award, Target, Shield } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';
import { DayEntry } from '@/types';

interface Props {
  win: DayEntry['win'];
  onSelect: (win: DayEntry['win']) => void;
}

const OPTIONS: { value: DayEntry['win']; label: string; sublabel: string; color: string; bgLight: string; icon: React.ElementType }[] = [
  { value: 'full', label: 'Full Win', sublabel: 'Nailed it', color: colors.teal, bgLight: colors.tealLight, icon: Award },
  { value: 'partial', label: 'Partial', sublabel: 'Good enough', color: colors.tealMid, bgLight: `${colors.tealMid}18`, icon: Target },
  { value: 'min', label: 'Minimum', sublabel: 'Showed up', color: colors.orange, bgLight: colors.orangeLight, icon: Shield },
];

function WinOption({ opt, active, onPress }: { opt: typeof OPTIONS[0]; active: boolean; onPress: () => void }) {
  const scale = useRef(new Animated.Value(1)).current;
  const iconScale = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(active ? 1 : 0)).current;
  const prevActive = useRef(active);
  const IconComp = opt.icon;

  useEffect(() => {
    Animated.timing(bgAnim, { toValue: active ? 1 : 0, duration: 200, useNativeDriver: false }).start();

    // Icon pop when becoming active
    if (active && !prevActive.current) {
      Animated.sequence([
        Animated.timing(iconScale, { toValue: 1.2, duration: 120, useNativeDriver: false }),
        Animated.timing(iconScale, { toValue: 1.0, duration: 100, useNativeDriver: false }),
      ]).start();
    }
    prevActive.current = active;
  }, [active, bgAnim, iconScale]);

  const handlePressIn = useCallback(() => {
    Animated.timing(scale, { toValue: 0.93, duration: 70, useNativeDriver: false }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 1.02, duration: 80, useNativeDriver: false }),
      Animated.timing(scale, { toValue: 1.0, duration: 60, useNativeDriver: false }),
    ]).start();
  }, [scale]);

  return (
    <Animated.View style={[styles.buttonWrap, { transform: [{ scale }] }]}>
      <TouchableOpacity
        style={[
          styles.button,
          active
            ? { backgroundColor: opt.color }
            : { backgroundColor: opt.bgLight },
        ]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.8}
        accessibilityRole="radio"
        accessibilityLabel={`${opt.label}: ${opt.sublabel}`}
        accessibilityState={{ selected: active }}
      >
        <Animated.View style={[styles.iconCircle, active ? { backgroundColor: `${colors.white}33` } : { backgroundColor: `${opt.color}15` }, { transform: [{ scale: iconScale }] }]}>
          <IconComp size={20} color={active ? colors.white : opt.color} strokeWidth={1.8} />
        </Animated.View>
        <Text style={[styles.text, active ? { color: colors.white } : { color: opt.color }]}>{opt.label}</Text>
        <Text style={[styles.sublabel, active ? { color: `${colors.white}99` } : { color: `${opt.color}80` }]}>{opt.sublabel}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export function WinSelector({ win, onSelect }: Props) {
  return (
    <View>
      <View style={styles.container}>
        {OPTIONS.map(opt => (
          <WinOption
            key={opt.value}
            opt={opt}
            active={win === opt.value}
            onPress={() => onSelect(win === opt.value ? null : opt.value)}
          />
        ))}
      </View>
      {!win && (
        <Text style={styles.hint}>All three count. Pick what fits today.</Text>
      )}
      {win === 'min' && (
        <Text style={styles.hint}>Minimum is not failure. It is showing up when things are hard.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 10,
    marginHorizontal: 16,
    marginTop: 8,
  },
  buttonWrap: {
    flex: 1,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 16,
    alignItems: 'center',
    gap: 6,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 2,
  },
  text: {
    fontFamily: fonts.heading,
    fontSize: 15,
    letterSpacing: -0.3,
  },
  sublabel: {
    fontFamily: fonts.body,
    fontSize: 11,
  },
  hint: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 8,
    marginHorizontal: 16,
    fontStyle: 'italic',
  },
});
