import React, { useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Card } from '@/components/ui/Card';
import { Slider } from '@/components/ui/Slider';
import { Ear, Repeat, HeartCrack, Layers, Waves, Drama, Search, Moon } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';
import { AuDHDSymptomDef, AuDHDSymptomEntry } from '@/types';

const ICON_MAP: Record<string, React.ElementType> = {
  ear: Ear,
  repeat: Repeat,
  'heart-crack': HeartCrack,
  layers: Layers,
  waves: Waves,
  drama: Drama,
  search: Search,
  moon: Moon,
};

interface Props {
  definition: AuDHDSymptomDef;
  entry: AuDHDSymptomEntry;
  onToggle: () => void;
  onSeverityChange: (val: number) => void;
  onNoteChange: (text: string) => void;
}

export const SymptomCard = React.memo(function SymptomCard({ definition, entry, onToggle, onSeverityChange, onNoteChange }: Props) {
  const IconComp = ICON_MAP[definition.icon] || Layers;

  // Toggle button animation
  const toggleScale = useRef(new Animated.Value(1)).current;
  const toggleBg = useRef(new Animated.Value(entry.happened ? 1 : 0)).current;
  const iconBg = useRef(new Animated.Value(entry.happened ? 1 : 0)).current;
  const detailsOpacity = useRef(new Animated.Value(entry.happened ? 1 : 0)).current;
  const detailsY = useRef(new Animated.Value(entry.happened ? 0 : -8)).current;
  const prevHappened = useRef(entry.happened);

  useEffect(() => {
    if (entry.happened !== prevHappened.current) {
      prevHappened.current = entry.happened;

      // Toggle button press feedback
      Animated.sequence([
        Animated.timing(toggleScale, { toValue: 0.93, duration: 60, useNativeDriver: false }),
        Animated.timing(toggleScale, { toValue: 1.0, duration: 100, useNativeDriver: false }),
      ]).start();

      // Background transitions
      Animated.timing(toggleBg, { toValue: entry.happened ? 1 : 0, duration: 200, useNativeDriver: false }).start();
      Animated.timing(iconBg, { toValue: entry.happened ? 1 : 0, duration: 200, useNativeDriver: false }).start();

      // Details expand/collapse
      if (entry.happened) {
        detailsOpacity.setValue(0);
        detailsY.setValue(-8);
        Animated.parallel([
          Animated.timing(detailsOpacity, { toValue: 1, duration: 250, useNativeDriver: false }),
          Animated.timing(detailsY, { toValue: 0, duration: 200, useNativeDriver: false }),
        ]).start();
      } else {
        Animated.parallel([
          Animated.timing(detailsOpacity, { toValue: 0, duration: 150, useNativeDriver: false }),
          Animated.timing(detailsY, { toValue: -8, duration: 120, useNativeDriver: false }),
        ]).start();
      }
    }
  }, [entry.happened, toggleScale, toggleBg, iconBg, detailsOpacity, detailsY]);

  const animatedToggleBg = toggleBg.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', colors.purple],
  });

  const animatedToggleTextColor = toggleBg.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.purple, '#fdfcfa'],
  });

  const animatedIconBg = iconBg.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.purpleLight, colors.purple],
  });

  return (
    <Card style={entry.happened ? styles.cardActive : undefined}>
      <View style={styles.header}>
        <Animated.View style={[styles.iconWrap, { backgroundColor: animatedIconBg }]}>
          <IconComp
            size={16}
            color={entry.happened ? '#fdfcfa' : colors.purple}
            strokeWidth={1.8}
          />
        </Animated.View>
        <View style={styles.titleGroup}>
          <Text style={styles.title}>{definition.title}</Text>
          <Text style={styles.description}>{definition.description}</Text>
        </View>
      </View>

      <Animated.View style={{ transform: [{ scale: toggleScale }], alignSelf: 'flex-start' }}>
        <TouchableOpacity
          onPress={onToggle}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`${definition.title}: ${entry.happened ? 'happened today' : 'mark as happened'}`}
          accessibilityState={{ selected: entry.happened }}
        >
          <Animated.View style={[styles.toggle, { backgroundColor: animatedToggleBg }]}>
            <Animated.Text style={[styles.toggleText, { color: animatedToggleTextColor }]}>
              {entry.happened ? 'Happened today' : 'Happened today'}
            </Animated.Text>
          </Animated.View>
        </TouchableOpacity>
      </Animated.View>

      {entry.happened && (
        <Animated.View style={[styles.details, { opacity: detailsOpacity, transform: [{ translateY: detailsY }] }]}>
          <Slider
            label="Severity"
            value={entry.severity}
            onValueChange={onSeverityChange}
            color={colors.purple}
          />
          <TextInput
            style={styles.noteInput}
            placeholder={definition.notePrompt}
            placeholderTextColor={colors.textLight}
            value={entry.note}
            onChangeText={onNoteChange}
          />
        </Animated.View>
      )}
    </Card>
  );
});

const styles = StyleSheet.create({
  cardActive: {
    backgroundColor: colors.purpleLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 1,
  },
  titleGroup: {
    flex: 1,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 17,
    color: colors.purple,
    letterSpacing: -0.3,
  },
  description: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textMid,
    marginTop: 3,
    lineHeight: 19,
  },
  toggle: {
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.purple,
  },
  toggleText: {
    fontFamily: fonts.heading,
    fontSize: 13,
    letterSpacing: -0.2,
  },
  details: {
    marginTop: 14,
  },
  noteInput: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 8,
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
    marginTop: 4,
  },
});
