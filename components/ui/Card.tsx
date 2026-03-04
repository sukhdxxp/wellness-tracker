import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { cardStyle } from '@/config/theme';

interface Props {
  children: React.ReactNode;
  borderColor?: string;
  style?: ViewStyle;
}

export function Card({ children, borderColor, style }: Props) {
  return (
    <View style={[styles.card, borderColor && { borderLeftWidth: 3, borderLeftColor: borderColor }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: cardStyle as any,
});
