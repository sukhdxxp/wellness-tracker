import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Heart, Check } from 'lucide-react-native';
import { colors, fonts } from '@/config/theme';

interface Props {
  items: string[];
}

export const RedDayProtocol = React.memo(function RedDayProtocol({ items }: Props) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Heart size={16} color={colors.orange} strokeWidth={2} />
          <Text style={styles.title}>Hard days -- this is enough</Text>
        </View>
        <View style={styles.list}>
          {items.map((item, i) => (
            <View key={i} style={styles.itemRow}>
              <Check size={13} color={colors.orange} strokeWidth={2} />
              <Text style={styles.item}>{item}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.closing}>Tomorrow is a different day. Rest now.</Text>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: 16,
    marginTop: 24,
  },
  card: {
    backgroundColor: colors.orangeLight,
    borderRadius: 18,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  title: {
    fontFamily: fonts.heading,
    fontSize: 18,
    color: colors.orange,
    letterSpacing: -0.4,
  },
  list: {
    gap: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingTop: 1,
  },
  item: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.textMid,
    flex: 1,
    lineHeight: 22,
  },
  closing: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.orange,
    marginTop: 12,
    fontStyle: 'italic',
    opacity: 0.7,
  },
});
