import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Platform, Animated } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  label: string;
  value: number;
  onValueChange: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  color?: string;
}

export function Slider({ label, value, onValueChange, min = 1, max = 10, step = 1, color = colors.teal }: Props) {
  const valueScale = useRef(new Animated.Value(1)).current;
  const valueOpacity = useRef(new Animated.Value(1)).current;
  const prevValue = useRef(value);

  useEffect(() => {
    if (value !== prevValue.current) {
      prevValue.current = value;
      // Pulse the value display: quick scale + brief opacity shift
      Animated.parallel([
        Animated.sequence([
          Animated.timing(valueScale, { toValue: 1.15, duration: 80, useNativeDriver: false }),
          Animated.timing(valueScale, { toValue: 1.0, duration: 100, useNativeDriver: false }),
        ]),
        Animated.sequence([
          Animated.timing(valueOpacity, { toValue: 0.6, duration: 40, useNativeDriver: false }),
          Animated.timing(valueOpacity, { toValue: 1.0, duration: 120, useNativeDriver: false }),
        ]),
      ]).start();
    }
  }, [value, valueScale, valueOpacity]);

  // Calculate fill percentage for the track highlight
  const fillPercent = ((value - min) / (max - min)) * 100;

  if (Platform.OS === 'web') {
    return (
      <View style={styles.container}>
        <View style={styles.labelRow}>
          <Text style={styles.label}>{label}</Text>
          <Animated.Text
            style={[
              styles.value,
              { color, transform: [{ scale: valueScale }], opacity: valueOpacity },
            ]}
          >
            {value}
          </Animated.Text>
        </View>
        <View style={styles.sliderRow}>
          <View style={styles.trackWrapper}>
            {/* Background track indicator showing filled portion */}
            <View style={styles.trackBg}>
              <View style={[styles.trackFill, { width: `${fillPercent}%`, backgroundColor: color }]} />
            </View>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              value={value}
              onChange={(e) => onValueChange(Number(e.target.value))}
              aria-label={`${label}: ${value}`}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={value}
              style={{
                width: '100%',
                accentColor: color,
                height: 6,
                cursor: 'pointer',
                position: 'relative' as any,
                zIndex: 2,
                opacity: 0.01,
              }}
            />
          </View>
        </View>
      </View>
    );
  }

  // Native fallback
  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        <Animated.Text
          style={[
            styles.value,
            { color, transform: [{ scale: valueScale }], opacity: valueOpacity },
          ]}
        >
          {value}
        </Animated.Text>
      </View>
      <View style={styles.sliderRow}>
        <View style={{ flex: 1, height: 6, backgroundColor: colors.warmGray, borderRadius: 3 }}>
          <View style={{ width: `${fillPercent}%`, height: 6, backgroundColor: color, borderRadius: 3 }} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 6,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textMid,
  },
  sliderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trackWrapper: {
    flex: 1,
    position: 'relative',
    height: 20,
    justifyContent: 'center',
  },
  trackBg: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 6,
    backgroundColor: colors.warmGray,
    borderRadius: 3,
    overflow: 'hidden',
  },
  trackFill: {
    height: 6,
    borderRadius: 3,
  },
  value: {
    fontFamily: fonts.heading,
    fontSize: 22,
    textAlign: 'right',
    letterSpacing: -1,
  },
});
