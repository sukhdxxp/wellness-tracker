import React, { useRef, useEffect } from 'react';
import { View, StyleSheet, ViewStyle, Animated, Easing } from 'react-native';
import { cardStyle, cardStyleLight, cardStyleTinted, cardStyleFlush } from '@/config/theme';

type CardVariant = 'default' | 'light' | 'tinted' | 'flush';

interface Props {
  children: React.ReactNode;
  borderColor?: string;
  style?: ViewStyle;
  delay?: number;
  variant?: CardVariant;
}

// Custom easing: ease-out-quart for natural deceleration
const easeOutQuart = Easing.bezier(0.25, 1, 0.5, 1);

export function Card({ children, borderColor, style, delay = 0, variant = 'default' }: Props) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(12)).current;
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 350,
          easing: easeOutQuart,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 350,
          easing: easeOutQuart,
          useNativeDriver: true,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [opacity, translateY, delay]);

  const variantStyles: Record<CardVariant, any> = {
    default: styles.card,
    light: styles.cardLight,
    tinted: styles.cardTinted,
    flush: styles.cardFlush,
  };

  const baseStyle = variantStyles[variant];

  return (
    <Animated.View
      style={[
        baseStyle,
        borderColor && { borderLeftWidth: 3, borderLeftColor: borderColor },
        style,
        { opacity, transform: [{ translateY }] },
      ]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: cardStyle as any,
  cardLight: cardStyleLight as any,
  cardTinted: cardStyleTinted as any,
  cardFlush: cardStyleFlush as any,
});
