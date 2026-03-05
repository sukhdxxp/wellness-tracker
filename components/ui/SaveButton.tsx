import React, { useState, useEffect, useRef } from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, Animated } from 'react-native';
import { Check } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  label: string;
  onPress: () => void;
  color?: string;
  saving?: boolean;
}

export function SaveButton({ label, onPress, color = colors.teal, saving = false }: Props) {
  const [showSuccess, setShowSuccess] = useState(false);
  const wasSaving = useRef(false);
  const successScale = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (wasSaving.current && !saving) {
      setShowSuccess(true);
      // Animate checkmark entrance
      successScale.setValue(0);
      Animated.sequence([
        Animated.timing(successScale, { toValue: 1.2, duration: 150, useNativeDriver: true }),
        Animated.timing(successScale, { toValue: 1.0, duration: 100, useNativeDriver: true }),
      ]).start();

      const timer = setTimeout(() => setShowSuccess(false), 1200);
      return () => clearTimeout(timer);
    }
    wasSaving.current = saving;
  }, [saving, successScale]);

  const handlePressIn = () => {
    Animated.timing(buttonScale, { toValue: 0.97, duration: 80, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.timing(buttonScale, { toValue: 1.0, duration: 100, useNativeDriver: true }).start();
  };

  const disabled = saving || showSuccess;

  return (
    <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
      <TouchableOpacity
        style={[styles.button, { backgroundColor: color }, disabled && styles.disabled]}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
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
            <Check size={20} color={colors.white} strokeWidth={2.5} />
          </Animated.View>
        ) : (
          <Text style={styles.text}>{label}</Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 20,
    paddingVertical: 15,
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
    fontSize: 15,
    letterSpacing: -0.3,
  },
});
