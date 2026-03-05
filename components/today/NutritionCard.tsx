import React, { useRef, useEffect } from 'react';
import { View, TouchableOpacity, Text, TextInput, StyleSheet, Animated } from 'react-native';
import { Check, Circle } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  proteinShakes: { label: string; time: string }[];
  proteinDone: number[];
  onToggleProtein: (index: number) => void;
  mealCheckboxes: string[];
  mealsDone: string[];
  onToggleMeal: (label: string) => void;
  sugar: string;
  onSetSugar: (val: any) => void;
  foodNotes: string;
  onFoodNotesChange: (text: string) => void;
}

const SUGAR_OPTIONS: { label: string; color: string }[] = [
  { label: 'None', color: colors.teal },
  { label: 'Small', color: colors.yellow },
  { label: 'Moderate', color: colors.orange },
  { label: 'High', color: colors.red },
];

function SugarButton({ label, optColor, active, onPress }: {
  label: string;
  optColor: string;
  active: boolean;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(active ? 1 : 0)).current;
  const prevActive = useRef(active);

  useEffect(() => {
    if (active !== prevActive.current) {
      prevActive.current = active;
      if (active) {
        Animated.sequence([
          Animated.timing(scale, { toValue: 0.94, duration: 60, useNativeDriver: false }),
          Animated.timing(scale, { toValue: 1.02, duration: 80, useNativeDriver: false }),
          Animated.timing(scale, { toValue: 1.0, duration: 50, useNativeDriver: false }),
        ]).start();
      }
      Animated.timing(bgAnim, { toValue: active ? 1 : 0, duration: 180, useNativeDriver: false }).start();
    }
  }, [active, scale, bgAnim]);

  const animatedBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', optColor],
  });

  const animatedBorder = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, optColor],
  });

  const animatedTextColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.textMid, colors.white],
  });

  return (
    <Animated.View style={[styles.sugarBtn, { transform: [{ scale }], backgroundColor: animatedBg, borderColor: animatedBorder }]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.sugarBtnInner} accessibilityRole="radio" accessibilityLabel={`Sugar: ${label}`} accessibilityState={{ selected: active }}>
        <Animated.Text style={[styles.sugarText, { color: animatedTextColor }]}>{label}</Animated.Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

function MealItem({ label, done, onPress }: { label: string; done: boolean; onPress: () => void }) {
  const checkScale = useRef(new Animated.Value(done ? 1 : 0)).current;
  const bgAnim = useRef(new Animated.Value(done ? 1 : 0)).current;
  const itemScale = useRef(new Animated.Value(1)).current;
  const prevDone = useRef(done);

  useEffect(() => {
    if (done !== prevDone.current) {
      prevDone.current = done;
      if (done) {
        Animated.sequence([
          Animated.timing(itemScale, { toValue: 0.97, duration: 50, useNativeDriver: false }),
          Animated.timing(itemScale, { toValue: 1.0, duration: 80, useNativeDriver: false }),
        ]).start();
        checkScale.setValue(0);
        Animated.sequence([
          Animated.timing(checkScale, { toValue: 1.15, duration: 100, useNativeDriver: false }),
          Animated.timing(checkScale, { toValue: 1.0, duration: 80, useNativeDriver: false }),
        ]).start();
      } else {
        Animated.timing(checkScale, { toValue: 0, duration: 80, useNativeDriver: false }).start();
      }
      Animated.timing(bgAnim, { toValue: done ? 1 : 0, duration: 180, useNativeDriver: false }).start();
    }
  }, [done, checkScale, bgAnim, itemScale]);

  const animatedBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', colors.orangeLight],
  });

  return (
    <Animated.View style={{ transform: [{ scale: itemScale }] }}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{ checked: done }}>
        <Animated.View style={[styles.mealItem, { backgroundColor: animatedBg }]}>
          {done ? (
            <Animated.View style={{ transform: [{ scale: checkScale }] }}>
              <Check size={14} color={colors.orange} strokeWidth={2} />
            </Animated.View>
          ) : (
            <Circle size={14} color={colors.textLight} strokeWidth={1.2} />
          )}
          <Text style={[styles.mealText, done && { color: colors.orange }]}>{label}</Text>
        </Animated.View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function ShakeTile({ shake, done, onPress }: { shake: { label: string; time: string }; done: boolean; onPress: () => void }) {
  const tileScale = useRef(new Animated.Value(1)).current;
  const bgAnim = useRef(new Animated.Value(done ? 1 : 0)).current;
  const prevDone = useRef(done);

  useEffect(() => {
    if (done !== prevDone.current) {
      prevDone.current = done;
      if (done) {
        Animated.sequence([
          Animated.timing(tileScale, { toValue: 0.95, duration: 60, useNativeDriver: false }),
          Animated.timing(tileScale, { toValue: 1.02, duration: 80, useNativeDriver: false }),
          Animated.timing(tileScale, { toValue: 1.0, duration: 50, useNativeDriver: false }),
        ]).start();
      }
      Animated.timing(bgAnim, { toValue: done ? 1 : 0, duration: 200, useNativeDriver: false }).start();
    }
  }, [done, tileScale, bgAnim]);

  const animatedBg = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.white, colors.tealLight],
  });

  const animatedBorder = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border, 'rgba(13,107,94,0.2)'],
  });

  return (
    <Animated.View style={[styles.shakeTile, { transform: [{ scale: tileScale }], backgroundColor: animatedBg, borderColor: animatedBorder }]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.shakeTileInner} accessibilityRole="checkbox" accessibilityLabel={`${shake.label} at ${shake.time}`} accessibilityState={{ checked: done }}>
        <Text style={[styles.shakeLabel, done && { color: colors.tealDark }]}>{shake.label}</Text>
        <Text style={[styles.shakeTime, done && { color: colors.teal }]}>{shake.time}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export const NutritionCard = React.memo(function NutritionCard({ proteinShakes, proteinDone, onToggleProtein, mealCheckboxes, mealsDone, onToggleMeal, sugar, onSetSugar, foodNotes, onFoodNotesChange }: Props) {
  return (
    <View>
      {/* Protein Shakes */}
      <Text style={styles.subheading}>Protein Shakes</Text>
      <View style={styles.shakeRow}>
        {proteinShakes.map((shake, i) => (
          <ShakeTile
            key={i}
            shake={shake}
            done={proteinDone.includes(i)}
            onPress={() => onToggleProtein(i)}
          />
        ))}
      </View>

      {/* Meals */}
      <Text style={styles.subheading}>Meals</Text>
      <View style={styles.mealsGrid}>
        {mealCheckboxes.map(label => (
          <MealItem
            key={label}
            label={label}
            done={mealsDone.includes(label)}
            onPress={() => onToggleMeal(label)}
          />
        ))}
      </View>

      {/* Sugar Intake */}
      <Text style={styles.subheading}>Sugar Intake</Text>
      <View style={styles.sugarRow}>
        {SUGAR_OPTIONS.map(opt => (
          <SugarButton
            key={opt.label}
            label={opt.label}
            optColor={opt.color}
            active={sugar === opt.label}
            onPress={() => onSetSugar(opt.label)}
          />
        ))}
      </View>

      {/* Food Notes */}
      <TextInput
        style={styles.input}
        placeholder="Food notes..."
        placeholderTextColor={colors.textLight}
        value={foodNotes}
        onChangeText={onFoodNotesChange}
        multiline
        numberOfLines={2}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  subheading: {
    fontFamily: fonts.heading,
    fontSize: 14,
    color: colors.textMid,
    marginTop: 14,
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  shakeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  shakeTile: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
  },
  shakeTileInner: {
    paddingVertical: 9,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  shakeLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.text,
  },
  shakeTime: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
    marginTop: 2,
  },
  mealsGrid: {
    gap: 5,
  },
  mealItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(192,98,42,0.12)',
    gap: 8,
  },
  mealText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
  },
  sugarRow: {
    flexDirection: 'row',
    gap: 6,
  },
  sugarBtn: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
  },
  sugarBtnInner: {
    paddingVertical: 7,
    alignItems: 'center',
  },
  sugarText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
  },
  input: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 8,
    paddingHorizontal: 2,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    minHeight: 36,
    marginTop: 10,
  },
});
