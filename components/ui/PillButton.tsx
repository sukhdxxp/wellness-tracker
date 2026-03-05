import React, { useRef, useCallback, useEffect } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
  activeColor?: string;
  activeBg?: string;
}

export function PillButton({ label, selected, onPress, activeColor = colors.white, activeBg = colors.teal }: Props) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(selected ? 1 : 0)).current;
  const prevSelected = useRef(selected);

  useEffect(() => {
    if (selected !== prevSelected.current) {
      prevSelected.current = selected;
      Animated.timing(bgAnim, {
        toValue: selected ? 1 : 0,
        duration: 180,
        useNativeDriver: false,
      }).start();
    }
  }, [selected, bgAnim]);

  const handlePressIn = useCallback(() => {
    Animated.timing(scaleAnim, {
      toValue: 0.92,
      duration: 80,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim]);

  const handlePressOut = useCallback(() => {
    // Quick settle with slight overshoot for snappy feel
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 1.03, duration: 80, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1.0, duration: 60, useNativeDriver: true }),
    ]).start();
  }, [scaleAnim]);

  const animatedBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', activeBg],
  });

  const animatedBorder = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, activeBg],
  });

  const animatedTextColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.textMid, activeColor],
  });

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[styles.pill]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.85}
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ selected }}
      >
        <Animated.View style={[StyleSheet.absoluteFill, styles.pillBg, { backgroundColor: animatedBg, borderColor: animatedBorder }]} />
        <Animated.Text style={[styles.text, { color: animatedTextColor }]}>{label}</Animated.Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingVertical: 7,
    paddingHorizontal: 15,
    borderRadius: 10,
    marginRight: 6,
    marginBottom: 6,
    overflow: 'hidden',
    position: 'relative',
  },
  pillBg: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    position: 'relative',
  },
});
