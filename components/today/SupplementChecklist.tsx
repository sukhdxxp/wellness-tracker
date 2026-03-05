import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Check, Circle, Sparkles } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  supplements: string[];
  done: string[];
  onToggle: (name: string) => void;
}

function SupplementItem({ name, checked, onToggle }: { name: string; checked: boolean; onToggle: () => void }) {
  const checkScale = useRef(new Animated.Value(checked ? 1 : 0)).current;
  const bgAnim = useRef(new Animated.Value(checked ? 1 : 0)).current;
  const prevChecked = useRef(checked);

  useEffect(() => {
    if (checked !== prevChecked.current) {
      prevChecked.current = checked;
      if (checked) {
        // Check animation: scale icon from 0 -> overshoot -> settle
        checkScale.setValue(0);
        Animated.sequence([
          Animated.timing(checkScale, { toValue: 1.2, duration: 120, useNativeDriver: false }),
          Animated.timing(checkScale, { toValue: 1.0, duration: 80, useNativeDriver: false }),
        ]).start();
      } else {
        Animated.timing(checkScale, { toValue: 0, duration: 100, useNativeDriver: false }).start();
      }
      Animated.timing(bgAnim, {
        toValue: checked ? 1 : 0,
        duration: 180,
        useNativeDriver: false,
      }).start();
    }
  }, [checked, checkScale, bgAnim]);

  const animatedBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', colors.tealLight],
  });

  return (
    <TouchableOpacity
      onPress={onToggle}
      activeOpacity={0.7}
      accessibilityRole="checkbox"
      accessibilityLabel={name}
      accessibilityState={{ checked }}
    >
      <Animated.View style={[styles.item, { backgroundColor: animatedBg }]}>
        {checked ? (
          <Animated.View style={{ transform: [{ scale: checkScale }] }}>
            <Check size={16} color={colors.teal} strokeWidth={2.5} />
          </Animated.View>
        ) : (
          <Circle size={16} color={colors.textLight} strokeWidth={1.5} />
        )}
        <Text style={[styles.text, checked && { color: colors.tealDark }]}>{name}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

export const SupplementChecklist = React.memo(function SupplementChecklist({ supplements, done, onToggle }: Props) {
  const allDone = supplements.length > 0 && done.length === supplements.length;
  const allDoneOpacity = useRef(new Animated.Value(0)).current;
  const allDoneY = useRef(new Animated.Value(6)).current;
  const prevAllDone = useRef(allDone);

  useEffect(() => {
    if (allDone && !prevAllDone.current) {
      allDoneOpacity.setValue(0);
      allDoneY.setValue(6);
      Animated.parallel([
        Animated.timing(allDoneOpacity, { toValue: 1, duration: 300, useNativeDriver: false }),
        Animated.timing(allDoneY, { toValue: 0, duration: 250, useNativeDriver: false }),
      ]).start();
    } else if (!allDone && prevAllDone.current) {
      Animated.timing(allDoneOpacity, { toValue: 0, duration: 150, useNativeDriver: false }).start();
    }
    prevAllDone.current = allDone;
  }, [allDone, allDoneOpacity, allDoneY]);

  return (
    <View style={styles.container}>
      {supplements.map(name => (
        <SupplementItem
          key={name}
          name={name}
          checked={done.includes(name)}
          onToggle={() => onToggle(name)}
        />
      ))}
      {allDone && (
        <Animated.View style={[styles.allDoneRow, { opacity: allDoneOpacity, transform: [{ translateY: allDoneY }] }]}>
          <Sparkles size={13} color={colors.teal} strokeWidth={2} />
          <Text style={styles.allDoneText}>All taken. Looking after yourself.</Text>
        </Animated.View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(26,122,122,0.15)',
    gap: 8,
  },
  text: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
  },
  allDoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: colors.tealLight,
    borderRadius: 8,
  },
  allDoneText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.teal,
  },
});
