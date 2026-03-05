import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  ClipboardList,
  Brain,
  BarChart2,
  Activity,
  Target,
} from 'lucide-react-native';
import { colors, fonts, spacing, cardStyle } from '@/config/theme';
import { DEFAULT_CONFIG } from '@/config/defaults';
import { saveConfig, setOnboarded } from '@/lib/storage';
import { useOnboarding } from './_layout';

interface GoalField {
  key: string;
  label: string;
  unit: string;
  placeholder: string;
}

const FIELDS: GoalField[] = [
  { key: 'startWeight', label: 'Current Weight', unit: 'kg', placeholder: '70' },
  { key: 'bodyFat', label: 'Current Body Fat', unit: '%', placeholder: '25' },
  { key: 'targetWeight', label: 'Target Weight', unit: 'kg', placeholder: '65' },
  { key: 'targetBodyFat', label: 'Target Body Fat', unit: '%', placeholder: '18' },
];

const VALUE_PROPS = [
  {
    Icon: ClipboardList,
    text: 'Log daily symptoms, routine, and nutrition',
  },
  {
    Icon: Brain,
    text: 'Track AuDHD patterns with clinical detail',
  },
  {
    Icon: BarChart2,
    text: 'See trends and insights over time',
  },
];

const TOUR_CARDS = [
  {
    Icon: ClipboardList,
    label: 'Today',
    description: 'Log your daily routine, symptoms, and wins',
    accent: colors.teal,
  },
  {
    Icon: Brain,
    label: 'AuDHD',
    description: 'Track neurodivergent symptoms and triggers',
    accent: colors.purple,
  },
  {
    Icon: Target,
    label: 'Body',
    description: 'Measure progress toward your goals',
    accent: colors.orange,
  },
  {
    Icon: BarChart2,
    label: 'Analytics',
    description: 'Discover patterns in your data',
    accent: colors.teal,
  },
];

function ProgressDots({ current, total }: { current: number; total: number }) {
  return (
    <View style={styles.dotsRow}>
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i + 1 === current ? styles.dotActive : styles.dotInactive,
          ]}
        />
      ))}
    </View>
  );
}

export default function OnboardingScreen() {
  const { completeOnboarding } = useOnboarding();
  const [step, setStep] = useState(1);
  const [values, setValues] = useState<Record<string, string>>({});

  const handleChange = (key: string, text: string) => {
    setValues(prev => ({ ...prev, [key]: text }));
  };

  const handleComplete = async () => {
    const config = {
      ...DEFAULT_CONFIG,
      bodyBaseline: {
        ...DEFAULT_CONFIG.bodyBaseline,
        startWeight: parseFloat(values.startWeight) || DEFAULT_CONFIG.bodyBaseline.startWeight,
        bodyFat: parseFloat(values.bodyFat) || DEFAULT_CONFIG.bodyBaseline.bodyFat,
        targetWeight: parseFloat(values.targetWeight) || DEFAULT_CONFIG.bodyBaseline.targetWeight,
        targetBodyFat: parseFloat(values.targetBodyFat) || DEFAULT_CONFIG.bodyBaseline.targetBodyFat,
      },
    };
    await saveConfig(config);
    await setOnboarded();
    completeOnboarding();
  };

  const handleSkip = async () => {
    await saveConfig(DEFAULT_CONFIG);
    await setOnboarded();
    completeOnboarding();
  };

  // -- Step 1: Welcome --
  if (step === 1) {
    return (
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollCentered}>
          <View style={styles.header}>
            <View style={styles.logoCircle}>
              <ClipboardList size={36} color={colors.teal} strokeWidth={1.8} />
            </View>
            <Text style={styles.welcomeTitle}>Wellness Tracker</Text>
            <Text style={styles.welcomeSubtitle}>
              Track your wellness, understand your patterns, build better days.
            </Text>
          </View>

          <View style={styles.valueProps}>
            {VALUE_PROPS.map((item, i) => (
              <View key={i} style={styles.valuePropRow}>
                <View style={styles.valuePropIcon}>
                  <item.Icon size={20} color={colors.teal} strokeWidth={1.8} />
                </View>
                <Text style={styles.valuePropText}>{item.text}</Text>
              </View>
            ))}
          </View>

          <Pressable
            style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.8 }]}
            onPress={() => setStep(2)}
          >
            <Text style={styles.primaryBtnText}>Get Started</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.skipBtn, pressed && { opacity: 0.7 }]}
            onPress={handleSkip}
          >
            <Text style={styles.skipBtnText}>Skip setup</Text>
          </Pressable>
        </ScrollView>
      </View>
    );
  }

  // -- Step 2: Body Goals --
  if (step === 2) {
    return (
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollCentered}>
          <ProgressDots current={2} total={3} />

          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Target size={28} color={colors.teal} strokeWidth={1.8} />
            </View>
            <Text style={styles.title}>Set Your Goals</Text>
            <Text style={styles.subtitle}>
              Optional — you can change these anytime in Profile
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.grid}>
              {FIELDS.map(f => (
                <View key={f.key} style={styles.field}>
                  <Text style={styles.fieldLabel}>{f.label}</Text>
                  <View style={styles.inputRow}>
                    <TextInput
                      style={styles.input}
                      keyboardType="decimal-pad"
                      placeholder={f.placeholder}
                      placeholderTextColor={colors.textLight}
                      value={values[f.key] || ''}
                      onChangeText={(text) => handleChange(f.key, text)}
                    />
                    <Text style={styles.unit}>{f.unit}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.8 }]}
            onPress={() => setStep(3)}
          >
            <Text style={styles.primaryBtnText}>Continue</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.skipBtn, pressed && { opacity: 0.7 }]}
            onPress={() => setStep(3)}
          >
            <Text style={styles.skipBtnText}>Skip</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // -- Step 3: Quick Tour --
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollCentered}>
        <ProgressDots current={3} total={3} />

        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Activity size={28} color={colors.teal} strokeWidth={1.8} />
          </View>
          <Text style={styles.title}>You're All Set!</Text>
          <Text style={styles.subtitle}>
            Here's what you can do with Wellness Tracker
          </Text>
        </View>

        <View style={styles.tourCards}>
          {TOUR_CARDS.map((card, i) => (
            <View key={i} style={[styles.tourCard, { borderLeftColor: card.accent }]}>
              <View style={[styles.tourCardIcon, { backgroundColor: card.accent + '15' }]}>
                <card.Icon size={20} color={card.accent} strokeWidth={1.8} />
              </View>
              <View style={styles.tourCardContent}>
                <Text style={styles.tourCardLabel}>{card.label}</Text>
                <Text style={styles.tourCardDesc}>{card.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [styles.primaryBtn, pressed && { opacity: 0.8 }]}
          onPress={handleComplete}
        >
          <Text style={styles.primaryBtnText}>Start Tracking</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  scrollCentered: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: 40,
  },

  // -- Progress Dots --
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dotActive: {
    backgroundColor: colors.teal,
  },
  dotInactive: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.tealMid,
  },

  // -- Header --
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  iconCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  welcomeTitle: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  welcomeSubtitle: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.textMid,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: spacing.lg,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 24,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMid,
    textAlign: 'center',
    lineHeight: 20,
  },

  // -- Value Props (Step 1) --
  valueProps: {
    marginBottom: spacing.xl,
    gap: 14,
  },
  valuePropRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  valuePropIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.tealLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  valuePropText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.text,
    flex: 1,
    lineHeight: 20,
  },

  // -- Body Goals Form (Step 2) --
  card: {
    ...cardStyle,
    marginHorizontal: 0,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  field: {
    flexBasis: '45%',
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 120,
  },
  fieldLabel: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    color: colors.textMid,
    marginBottom: 4,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  input: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 12,
    fontFamily: fonts.body,
    fontSize: 16,
    color: colors.text,
  },
  unit: {
    flexShrink: 0,
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textLight,
  },

  // -- Tour Cards (Step 3) --
  tourCards: {
    gap: 10,
    marginBottom: spacing.lg,
  },
  tourCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    borderLeftWidth: 3,
    paddingVertical: 14,
    paddingHorizontal: 14,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  tourCardIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  tourCardContent: {
    flex: 1,
  },
  tourCardLabel: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.text,
    marginBottom: 2,
  },
  tourCardDesc: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMid,
    lineHeight: 18,
  },

  // -- Buttons --
  primaryBtn: {
    backgroundColor: colors.teal,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  primaryBtnText: {
    fontFamily: fonts.bodyBold,
    fontSize: 16,
    color: colors.white,
  },
  skipBtn: {
    paddingVertical: 14,
    alignItems: 'center',
  },
  skipBtnText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.textLight,
  },
});
