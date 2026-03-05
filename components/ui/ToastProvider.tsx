import React, { createContext, useContext, useState, useCallback, useRef, useEffect } from 'react';
import { Animated, Text, StyleSheet } from 'react-native';
import { colors, fonts, TAB_BAR_HEIGHT } from '@/config/theme';

interface ToastContextType {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextType>({ showToast: () => {} });

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    setVisible(true);
    opacity.setValue(0);
    translateY.setValue(20);
    scale.setValue(0.9);

    // Enter: 150ms, snappier
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 150, useNativeDriver: false }),
      Animated.timing(translateY, { toValue: 0, duration: 150, useNativeDriver: false }),
      Animated.timing(scale, { toValue: 1.0, duration: 150, useNativeDriver: false }),
    ]).start();

    // Hold 2000ms, then exit: 250ms
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: false }),
        Animated.timing(translateY, { toValue: 20, duration: 250, useNativeDriver: false }),
        Animated.timing(scale, { toValue: 0.9, duration: 250, useNativeDriver: false }),
      ]).start(() => setVisible(false));
    }, 2000);
  }, [opacity, translateY, scale]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {visible && (
        <Animated.View style={[styles.toast, { opacity, transform: [{ translateY }, { scale }] }]} accessibilityRole="alert" accessibilityLiveRegion="polite">
          <Text style={styles.toastText}>{message}</Text>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT + 16,
    left: 20,
    right: 20,
    alignSelf: 'center',
    backgroundColor: colors.tealDark,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    zIndex: 9999,
    alignItems: 'center',
  },
  toastText: {
    color: colors.white,
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
  },
});
