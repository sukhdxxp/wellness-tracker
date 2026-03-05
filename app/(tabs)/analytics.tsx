import React, { useState, useCallback } from 'react';
import { ScrollView, View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { PillTabs } from '@/components/ui/PillTabs';
import { WeekView } from '@/components/analytics/WeekView';
import { AuDHDView } from '@/components/analytics/AuDHDView';
import { CalendarView } from '@/components/analytics/CalendarView';
import { BodyView } from '@/components/analytics/BodyView';
import { TabErrorBoundary } from '@/components/ui/ErrorBoundary';
import { useConfig } from '@/hooks/useConfig';
import { colors, fonts } from '@/config/theme';
import { StorageData } from '@/types';
import * as storage from '@/lib/storage';

const TABS = [
  { key: 'week', label: 'Week' },
  { key: 'audhd', label: 'AuDHD' },
  { key: 'calendar', label: 'Calendar' },
  { key: 'body', label: 'Body' },
];

function AnalyticsScreenContent() {
  const [view, setView] = useState('week');
  const [data, setData] = useState<StorageData | null>(null);
  const { config } = useConfig();

  useFocusEffect(useCallback(() => {
    storage.loadAll().then(setData);
  }, []));

  if (!data) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.teal} />
        <Text style={styles.loadingText}>Crunching your numbers...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <PillTabs tabs={TABS} activeKey={view} onSelect={setView} />

      {view === 'week' && <WeekView data={data} />}
      {view === 'audhd' && <AuDHDView data={data} />}
      {view === 'calendar' && <CalendarView data={data} />}
      {view === 'body' && <BodyView data={data} config={config} />}
    </ScrollView>
  );
}

export default function AnalyticsScreen() {
  return (
    <TabErrorBoundary fallbackTitle="Could not load analytics">
      <AnalyticsScreenContent />
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 80 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream, gap: 12 },
  loadingText: { fontFamily: fonts.body, fontSize: 14, color: colors.textLight },
});
