import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Flame, Trophy, Zap } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';
import { DayEntry } from '@/types';

interface Props {
  streak: number;
  win: DayEntry['win'];
}

export const StreakBar = React.memo(function StreakBar({ streak, win }: Props) {
  const winLabels: Record<string, { label: string; textColor: string; bg: string }> = {
    full: { label: 'Full Win', textColor: colors.white, bg: `${colors.white}33` },
    partial: { label: 'Partial', textColor: `${colors.white}E6`, bg: `${colors.white}1A` },
    min: { label: 'Minimum', textColor: colors.white, bg: `${colors.orange}BF` },
  };
  const current = win ? winLabels[win] : null;
  const isPersonalBest = streak >= 7;
  const isMilestone = streak >= 3;

  // Animate streak number on mount and on change
  const numberScale = useRef(new Animated.Value(0.6)).current;
  const numberOpacity = useRef(new Animated.Value(0)).current;
  const flameOpacity = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0)).current;
  const prevStreak = useRef(streak);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!hasAnimated.current) {
      hasAnimated.current = true;
      Animated.parallel([
        Animated.timing(numberScale, { toValue: 1, duration: 400, useNativeDriver: false }),
        Animated.timing(numberOpacity, { toValue: 1, duration: 300, useNativeDriver: false }),
      ]).start(() => {
        if (streak > 0) {
          Animated.timing(flameOpacity, { toValue: 1, duration: 200, useNativeDriver: false }).start();
        }
        if (isMilestone) {
          Animated.timing(glowOpacity, { toValue: 1, duration: 600, useNativeDriver: false }).start();
        }
      });
    } else if (streak !== prevStreak.current) {
      prevStreak.current = streak;
      Animated.sequence([
        Animated.timing(numberScale, { toValue: 1.15, duration: 150, useNativeDriver: false }),
        Animated.timing(numberScale, { toValue: 1.0, duration: 200, useNativeDriver: false }),
      ]).start();
    }
  }, [streak, numberScale, numberOpacity, flameOpacity, glowOpacity]);

  // Win pill entrance
  const winPillScale = useRef(new Animated.Value(0.8)).current;
  const winPillOpacity = useRef(new Animated.Value(0)).current;
  const prevWin = useRef(win);

  useEffect(() => {
    if (win !== prevWin.current) {
      prevWin.current = win;
      if (win) {
        winPillScale.setValue(0.8);
        winPillOpacity.setValue(0);
        Animated.parallel([
          Animated.timing(winPillScale, { toValue: 1, duration: 200, useNativeDriver: false }),
          Animated.timing(winPillOpacity, { toValue: 1, duration: 150, useNativeDriver: false }),
        ]).start();
      }
    }
  }, [win, winPillScale, winPillOpacity]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {/* Layered decorative circles for depth */}
        <View style={styles.decorCircleLarge} />
        <View style={styles.decorCircleSmall} />

        <View style={styles.left}>
          <View style={styles.numberBlock}>
            {isMilestone && (
              <Animated.View style={[styles.glowRing, { opacity: glowOpacity }]} />
            )}
            <Animated.Text
              style={[
                styles.number,
                { opacity: numberOpacity, transform: [{ scale: numberScale }] },
              ]}
            >
              {streak}
            </Animated.Text>
          </View>
          <View style={styles.labelStack}>
            <Text style={styles.dayLabel}>day</Text>
            <Text style={styles.streakLabel}>streak</Text>
          </View>
          {streak > 0 && streak < 7 && (
            <Animated.View style={{ opacity: flameOpacity }}>
              <Flame size={14} color={`${colors.orangeWarm}99`} strokeWidth={2} />
            </Animated.View>
          )}
        </View>

        <View style={styles.right}>
          {streak === 0 && !win && (
            <Text style={styles.zeroEncouragement}>Today is day one</Text>
          )}
          {isPersonalBest && (
            <View style={styles.bestBadge}>
              <Trophy size={12} color={colors.amber} strokeWidth={2.5} />
              <Text style={styles.personalBest}>Best</Text>
            </View>
          )}
          {isMilestone && !isPersonalBest && (
            <View style={styles.milestoneBadge}>
              <Zap size={11} color={colors.orangeWarm} strokeWidth={2.5} />
              <Text style={styles.milestoneText}>On fire</Text>
            </View>
          )}
          {current && (
            <Animated.View
              style={[
                styles.winPill,
                { backgroundColor: current.bg },
                { opacity: winPillOpacity, transform: [{ scale: winPillScale }] },
              ]}
            >
              <Text style={[styles.winText, { color: current.textColor }]}>{current.label}</Text>
            </Animated.View>
          )}
        </View>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  bar: {
    backgroundColor: colors.tealDark,
    borderRadius: 20,
    paddingVertical: 24,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  decorCircleLarge: {
    position: 'absolute',
    top: -50,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: `${colors.white}08`,
  },
  decorCircleSmall: {
    position: 'absolute',
    bottom: -20,
    left: 40,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${colors.white}05`,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  numberBlock: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  glowRing: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: `${colors.orangeWarm}14`,
  },
  number: {
    fontFamily: fonts.heading,
    fontSize: 56,
    color: colors.white,
    letterSpacing: -2,
    lineHeight: 60,
  },
  labelStack: {
    flexDirection: 'column',
  },
  dayLabel: {
    fontFamily: fonts.heading,
    fontSize: 15,
    color: `${colors.white}B3`,
    letterSpacing: -0.3,
    lineHeight: 18,
  },
  streakLabel: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: `${colors.white}66`,
    lineHeight: 16,
  },
  right: {
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 8,
  },
  bestBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: `${colors.amber}26`,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 8,
  },
  personalBest: {
    fontFamily: fonts.heading,
    fontSize: 12,
    color: colors.amber,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  milestoneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.orangeWarm}1F`,
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  milestoneText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.orangeWarm,
  },
  zeroEncouragement: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: `${colors.white}80`,
    fontStyle: 'italic',
  },
  winPill: {
    paddingVertical: 7,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  winText: {
    fontFamily: fonts.heading,
    fontSize: 13,
    letterSpacing: -0.2,
  },
});
