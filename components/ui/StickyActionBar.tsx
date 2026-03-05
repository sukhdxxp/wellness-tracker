import React, { useEffect, useRef } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated, ActivityIndicator } from 'react-native';
import { Check } from 'lucide-react-native';
import { colors, fonts, TAB_BAR_HEIGHT } from '@/config/theme';

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  visible: boolean;
}

export function StickyActionBar({ label, onPress, color = colors.teal, visible }: Props) {
  const translateY = useRef(new Animated.Value(visible ? 0 : 80)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;
  const successScale = useRef(new Animated.Value(0)).current;
  const successBgAnim = useRef(new Animated.Value(0)).current;
  const [saving, setSaving] = React.useState(false);
  const [showSuccess, setShowSuccess] = React.useState(false);

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: visible ? 0 : 80,
      useNativeDriver: true,
      tension: 120,
      friction: 14,
    }).start();
  }, [visible]);

  const handlePress = async () => {
    if (saving || showSuccess) return;
    // Press animation
    Animated.sequence([
      Animated.timing(buttonScale, { toValue: 0.96, duration: 60, useNativeDriver: true }),
      Animated.timing(buttonScale, { toValue: 1.0, duration: 80, useNativeDriver: true }),
    ]).start();

    setSaving(true);
    try {
      await onPress();
      setSaving(false);
      setShowSuccess(true);

      // Success animation: checkmark scales in, background pulses
      successScale.setValue(0);
      successBgAnim.setValue(0);
      // successScale is transform-only → native driver; successBgAnim is color interpolation → JS driver
      Animated.sequence([
        Animated.timing(successScale, { toValue: 1.25, duration: 150, useNativeDriver: true }),
        Animated.timing(successScale, { toValue: 1.0, duration: 100, useNativeDriver: true }),
      ]).start();
      Animated.sequence([
        Animated.timing(successBgAnim, { toValue: 1, duration: 200, useNativeDriver: false }),
        Animated.timing(successBgAnim, { toValue: 0, duration: 800, useNativeDriver: false }),
      ]).start();

      setTimeout(() => setShowSuccess(false), 1400);
    } catch {
      setSaving(false);
    }
  };

  const disabled = saving || showSuccess;

  const animatedSuccessBg = successBgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [color, colors.tealDark],
  });

  return (
    <Animated.View
      style={[styles.container, { transform: [{ translateY }] }]}
      pointerEvents={visible ? 'auto' : 'none'}
      accessibilityElementsHidden={!visible}
      importantForAccessibility={visible ? 'auto' : 'no-hide-descendants'}
    >
      <View style={styles.inner}>
        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity
            style={[
              styles.button,
              { backgroundColor: color },
              disabled && styles.disabled,
            ]}
            onPress={handlePress}
            activeOpacity={0.85}
            disabled={disabled}
            accessibilityRole="button"
            accessibilityLabel={saving ? 'Saving' : showSuccess ? 'Saved' : label}
            accessibilityState={{ disabled, busy: saving }}
          >
            {saving ? (
              <ActivityIndicator color={colors.white} size="small" />
            ) : showSuccess ? (
              <Animated.View style={{ transform: [{ scale: successScale }] }}>
                <Check size={22} color={colors.white} strokeWidth={2.5} />
              </Animated.View>
            ) : (
              <Text style={styles.text}>{label}</Text>
            )}
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  inner: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: colors.cream,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  disabled: {
    opacity: 0.7,
  },
  text: {
    color: colors.white,
    fontFamily: fonts.heading,
    fontSize: 16,
    letterSpacing: -0.3,
  },
});
