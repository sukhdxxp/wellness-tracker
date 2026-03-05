import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, Text, StyleSheet, Animated } from 'react-native';
import { Check, Sparkles } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';
import { RoutineBlock } from '@/types';

interface Props {
  blocks: RoutineBlock[];
  done: number[];
  onToggle: (index: number) => void;
}

function RoutineItem({ block, isDone, isLast, onToggle }: {
  block: RoutineBlock;
  isDone: boolean;
  isLast: boolean;
  onToggle: () => void;
}) {
  const dotScale = useRef(new Animated.Value(1)).current;
  const dotBg = useRef(new Animated.Value(isDone ? 1 : 0)).current;
  const checkOpacity = useRef(new Animated.Value(isDone ? 1 : 0)).current;
  const labelBg = useRef(new Animated.Value(isDone ? 1 : 0)).current;
  const lineColor = useRef(new Animated.Value(isDone ? 1 : 0)).current;
  const rowScale = useRef(new Animated.Value(1)).current;
  const prevDone = useRef(isDone);

  useEffect(() => {
    if (isDone !== prevDone.current) {
      prevDone.current = isDone;
      if (isDone) {
        // 1. Quick press-down feel on the whole row
        Animated.timing(rowScale, { toValue: 0.98, duration: 60, useNativeDriver: false }).start(() => {
          Animated.timing(rowScale, { toValue: 1.0, duration: 100, useNativeDriver: false }).start();
        });

        // 2. Dot scales up, fills with color, check appears
        Animated.sequence([
          Animated.timing(dotScale, { toValue: 1.5, duration: 120, useNativeDriver: false }),
          Animated.timing(dotScale, { toValue: 1.0, duration: 150, useNativeDriver: false }),
        ]).start();

        Animated.timing(dotBg, { toValue: 1, duration: 150, useNativeDriver: false }).start();
        Animated.timing(checkOpacity, { toValue: 1, duration: 120, useNativeDriver: false }).start();

        // 3. Label background transition
        Animated.timing(labelBg, { toValue: 1, duration: 200, useNativeDriver: false }).start();

        // 4. Line fills with color
        Animated.timing(lineColor, { toValue: 1, duration: 250, useNativeDriver: false }).start();
      } else {
        Animated.parallel([
          Animated.timing(dotBg, { toValue: 0, duration: 150, useNativeDriver: false }),
          Animated.timing(checkOpacity, { toValue: 0, duration: 100, useNativeDriver: false }),
          Animated.timing(labelBg, { toValue: 0, duration: 150, useNativeDriver: false }),
          Animated.timing(lineColor, { toValue: 0, duration: 150, useNativeDriver: false }),
        ]).start();
      }
    }
  }, [isDone, dotScale, dotBg, checkOpacity, labelBg, lineColor, rowScale]);

  const animatedDotBg = dotBg.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.white, colors.teal],
  });

  const animatedDotBorder = dotBg.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, colors.teal],
  });

  const animatedLabelBg = labelBg.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.warmGray, colors.tealLight],
  });

  const animatedLabelBorder = labelBg.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', 'rgba(13,107,94,0.15)'],
  });

  const animatedLineColor = lineColor.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, colors.teal],
  });

  return (
    <Animated.View style={{ transform: [{ scale: rowScale }] }}>
      <TouchableOpacity style={styles.row} onPress={onToggle} activeOpacity={0.8} accessibilityRole="checkbox" accessibilityLabel={`${block.time} ${block.label}`} accessibilityState={{ checked: isDone }}>
        <Text style={[styles.time, isDone && styles.timeDone]}>{block.time}</Text>
        <View style={styles.dotCol}>
          <Animated.View
            style={[
              styles.dot,
              {
                backgroundColor: animatedDotBg,
                borderColor: animatedDotBorder,
                transform: [{ scale: dotScale }],
              },
            ]}
          >
            <Animated.View style={{ opacity: checkOpacity }}>
              <Check size={8} color={colors.white} strokeWidth={3} />
            </Animated.View>
          </Animated.View>
          {!isLast && (
            <Animated.View style={[styles.line, { backgroundColor: animatedLineColor }]} />
          )}
        </View>
        <Animated.View
          style={[
            styles.label,
            { backgroundColor: animatedLabelBg, borderColor: animatedLabelBorder },
          ]}
        >
          <Text style={[styles.labelText, isDone && { color: colors.tealDark }]}>{block.label}</Text>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

export const RoutineTimeline = React.memo(function RoutineTimeline({ blocks, done, onToggle }: Props) {
  const allDone = blocks.length > 0 && done.length === blocks.length;
  const completionOpacity = useRef(new Animated.Value(0)).current;
  const completionY = useRef(new Animated.Value(8)).current;
  const prevAllDone = useRef(allDone);

  useEffect(() => {
    if (allDone && !prevAllDone.current) {
      completionOpacity.setValue(0);
      completionY.setValue(8);
      Animated.parallel([
        Animated.timing(completionOpacity, { toValue: 1, duration: 350, useNativeDriver: false }),
        Animated.timing(completionY, { toValue: 0, duration: 300, useNativeDriver: false }),
      ]).start();
    } else if (!allDone && prevAllDone.current) {
      Animated.timing(completionOpacity, { toValue: 0, duration: 150, useNativeDriver: false }).start();
    }
    prevAllDone.current = allDone;
  }, [allDone, completionOpacity, completionY]);

  return (
    <View style={styles.container}>
      {blocks.map((block, i) => {
        const isDone = done.includes(block.index);
        const isLast = i === blocks.length - 1;
        return (
          <RoutineItem
            key={block.index}
            block={block}
            isDone={isDone}
            isLast={isLast}
            onToggle={() => onToggle(block.index)}
          />
        );
      })}
      {allDone && (
        <Animated.View
          style={[
            styles.completionBanner,
            { opacity: completionOpacity, transform: [{ translateY: completionY }] },
          ]}
        >
          <Sparkles size={14} color={colors.teal} strokeWidth={2} />
          <Text style={styles.completionText}>Entire routine done. That takes real effort.</Text>
        </Animated.View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 40,
  },
  time: {
    width: 55,
    textAlign: 'right',
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    color: colors.textLight,
    paddingTop: 9,
    paddingRight: 8,
  },
  timeDone: {
    color: colors.tealMid,
  },
  dotCol: {
    alignItems: 'center',
    width: 20,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.white,
    marginTop: 7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  line: {
    width: 1.5,
    flex: 1,
    backgroundColor: colors.border,
    minHeight: 16,
  },
  label: {
    flex: 1,
    marginLeft: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    marginBottom: 4,
  },
  labelText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
  },
  completionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: colors.tealLight,
    borderRadius: 10,
    marginLeft: 75,
  },
  completionText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.tealDark,
  },
});
