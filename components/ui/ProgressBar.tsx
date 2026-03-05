import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  progress: number; // 0-100
  label?: string;
  color?: string;
  height?: number;
}

export const ProgressBar = React.memo(function ProgressBar({ progress, label, color = colors.teal, height = 8 }: Props) {
  const clamped = Math.max(0, Math.min(100, progress));
  const fillWidth = useRef(new Animated.Value(0)).current;
  const prevProgress = useRef(0);

  useEffect(() => {
    if (clamped !== prevProgress.current) {
      const duration = Math.abs(clamped - prevProgress.current) > 30 ? 500 : 300;
      prevProgress.current = clamped;
      Animated.timing(fillWidth, {
        toValue: clamped,
        duration,
        useNativeDriver: false,
      }).start();
    }
  }, [clamped, fillWidth]);

  const animatedWidth = fillWidth.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.track, { height }]}>
        <Animated.View style={[styles.fill, { width: animatedWidth, backgroundColor: color, height }]} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
    marginBottom: 4,
  },
  track: {
    backgroundColor: colors.warmGray,
    borderRadius: 6,
    overflow: 'hidden',
  },
  fill: {
    borderRadius: 6,
  },
});
