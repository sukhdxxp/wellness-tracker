import React, { useRef, useEffect, useCallback } from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet, View, Animated } from 'react-native';
import { colors, fonts } from '@/config/theme';

interface Tab {
  key: string;
  label: string;
}

interface Props {
  tabs: Tab[];
  activeKey: string;
  onSelect: (key: string) => void;
  activeColor?: string;
}

function TabItem({ tab, active, activeColor, onPress }: {
  tab: Tab;
  active: boolean;
  activeColor: string;
  onPress: () => void;
}) {
  const bgAnim = useRef(new Animated.Value(active ? 1 : 0)).current;
  const scale = useRef(new Animated.Value(1)).current;
  const prevActive = useRef(active);

  useEffect(() => {
    if (active !== prevActive.current) {
      prevActive.current = active;
      Animated.timing(bgAnim, {
        toValue: active ? 1 : 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [active, bgAnim]);

  const handlePressIn = useCallback(() => {
    Animated.timing(scale, { toValue: 0.95, duration: 60, useNativeDriver: false }).start();
  }, [scale]);

  const handlePressOut = useCallback(() => {
    Animated.timing(scale, { toValue: 1.0, duration: 80, useNativeDriver: false }).start();
  }, [scale]);

  const animatedBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.warmGray, activeColor],
  });

  const animatedTextColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.textMid, colors.white],
  });

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.85}
        accessibilityRole="tab"
        accessibilityLabel={tab.label}
        accessibilityState={{ selected: active }}
      >
        <Animated.View style={[styles.tab, { backgroundColor: animatedBg }]}>
          <Animated.Text style={[styles.tabText, { color: animatedTextColor }]}>{tab.label}</Animated.Text>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export function PillTabs({ tabs, activeKey, onSelect, activeColor = colors.teal }: Props) {
  return (
    <View style={styles.wrapper}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
        {tabs.map(tab => (
          <TabItem
            key={tab.key}
            tab={tab}
            active={tab.key === activeKey}
            activeColor={activeColor}
            onPress={() => onSelect(tab.key)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  container: {
    gap: 8,
  },
  tab: {
    paddingVertical: 9,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  tabText: {
    fontFamily: fonts.heading,
    fontSize: 13,
    letterSpacing: -0.2,
  },
});
