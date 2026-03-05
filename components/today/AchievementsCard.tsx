import React, { useRef, useEffect } from 'react';
import { View, TextInput, Text, StyleSheet, Animated } from 'react-native';
import { Check, Sparkles } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

const PLACEHOLDERS = [
  'Got out of bed...',
  'Made it through the afternoon...',
  'Even something small counts...',
];

interface Props {
  done1: string;
  done2: string;
  done3: string;
  onChange: (field: 'done1' | 'done2' | 'done3', value: string) => void;
}

function AchievementRow({ num, field, value, onChange, placeholder }: {
  num: string;
  field: 'done1' | 'done2' | 'done3';
  value: string;
  onChange: (field: 'done1' | 'done2' | 'done3', value: string) => void;
  placeholder: string;
}) {
  const filled = value.trim().length > 0;
  const markerScale = useRef(new Animated.Value(1)).current;
  const markerBg = useRef(new Animated.Value(filled ? 1 : 0)).current;
  const checkOpacity = useRef(new Animated.Value(filled ? 1 : 0)).current;
  const prevFilled = useRef(filled);

  useEffect(() => {
    if (filled !== prevFilled.current) {
      prevFilled.current = filled;
      if (filled) {
        // Marker fills in: scale pop + background transition + check fades in
        Animated.parallel([
          Animated.sequence([
            Animated.timing(markerScale, { toValue: 1.25, duration: 120, useNativeDriver: false }),
            Animated.timing(markerScale, { toValue: 1.0, duration: 100, useNativeDriver: false }),
          ]),
          Animated.timing(markerBg, { toValue: 1, duration: 200, useNativeDriver: false }),
          Animated.timing(checkOpacity, { toValue: 1, duration: 150, useNativeDriver: false }),
        ]).start();
      } else {
        Animated.parallel([
          Animated.timing(markerBg, { toValue: 0, duration: 150, useNativeDriver: false }),
          Animated.timing(checkOpacity, { toValue: 0, duration: 100, useNativeDriver: false }),
        ]).start();
      }
    }
  }, [filled, markerScale, markerBg, checkOpacity]);

  const animatedMarkerBg = markerBg.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.warmGray, colors.amber],
  });

  return (
    <View style={styles.row}>
      <Animated.View style={[
        styles.marker,
        { backgroundColor: animatedMarkerBg, transform: [{ scale: markerScale }] },
      ]}>
        {filled ? (
          <Animated.View style={{ opacity: checkOpacity }}>
            <Check size={12} color="#fdfcfa" strokeWidth={2.5} />
          </Animated.View>
        ) : (
          <Text style={styles.markerNum}>{num}</Text>
        )}
      </Animated.View>
      <TextInput
        style={[styles.input, filled && styles.inputFilled]}
        placeholder={placeholder}
        placeholderTextColor={colors.textLight}
        value={value}
        onChangeText={(v) => onChange(field, v)}
      />
    </View>
  );
}

export const AchievementsCard = React.memo(function AchievementsCard({ done1, done2, done3, onChange }: Props) {
  const items = [
    { num: '1', field: 'done1' as const, value: done1 },
    { num: '2', field: 'done2' as const, value: done2 },
    { num: '3', field: 'done3' as const, value: done3 },
  ];

  const filledCount = items.filter(i => i.value.trim().length > 0).length;

  // Animate feedback messages
  const messageOpacity = useRef(new Animated.Value(0)).current;
  const messageY = useRef(new Animated.Value(6)).current;
  const prevFilledCount = useRef(filledCount);

  useEffect(() => {
    if (filledCount !== prevFilledCount.current) {
      // Fade out old message, then fade in new
      Animated.timing(messageOpacity, { toValue: 0, duration: 100, useNativeDriver: false }).start(() => {
        messageY.setValue(6);
        Animated.parallel([
          Animated.timing(messageOpacity, { toValue: 1, duration: 250, useNativeDriver: false }),
          Animated.timing(messageY, { toValue: 0, duration: 200, useNativeDriver: false }),
        ]).start();
      });
      prevFilledCount.current = filledCount;
    }
  }, [filledCount, messageOpacity, messageY]);

  return (
    <View style={styles.container}>
      {/* Progress dots */}
      <View style={styles.progressRow}>
        {[0, 1, 2].map(i => (
          <View
            key={i}
            style={[
              styles.progressDot,
              i < filledCount && { backgroundColor: colors.amber },
            ]}
          />
        ))}
      </View>

      {filledCount === 0 && (
        <Text style={styles.prompt}>No matter how small. You did things today.</Text>
      )}
      {items.map((item, idx) => (
        <AchievementRow
          key={item.field}
          num={item.num}
          field={item.field}
          value={item.value}
          onChange={onChange}
          placeholder={PLACEHOLDERS[idx]}
        />
      ))}
      {filledCount === 3 && (
        <Animated.View
          style={[
            styles.allDoneRow,
            { opacity: messageOpacity, transform: [{ translateY: messageY }] },
          ]}
        >
          <Sparkles size={14} color={colors.amber} strokeWidth={2} />
          <Animated.Text style={styles.allDone}>
            Three wins. On a day like today, that is genuinely impressive.
          </Animated.Text>
        </Animated.View>
      )}
      {filledCount === 1 && (
        <Animated.Text
          style={[
            styles.oneDown,
            { opacity: messageOpacity, transform: [{ translateY: messageY }] },
          ]}
        >
          One is enough. Two more if you feel like it.
        </Animated.Text>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 4,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  marker: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  markerNum: {
    fontFamily: fonts.heading,
    fontSize: 13,
    color: colors.textLight,
  },
  input: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 10,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    lineHeight: 22,
  },
  inputFilled: {
    borderBottomColor: `${colors.amber}25`,
  },
  prompt: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
    marginBottom: 4,
    fontStyle: 'italic',
  },
  allDoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: colors.amberLight,
    borderRadius: 10,
  },
  allDone: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.amber,
    letterSpacing: -0.2,
    flex: 1,
  },
  oneDown: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textLight,
    marginTop: 6,
    fontStyle: 'italic',
  },
});
