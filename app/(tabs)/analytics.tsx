import React, { useState, useEffect } from 'react';
import { ScrollView, View, StyleSheet, ActivityIndicator } from 'react-native';
import { PillTabs } from '@/components/ui/PillTabs';
import { WeekView } from '@/components/analytics/WeekView';
import { AuDHDView } from '@/components/analytics/AuDHDView';
import { CalendarView } from '@/components/analytics/CalendarView';
import { BodyView } from '@/components/analytics/BodyView';
import { useConfig } from '@/hooks/useConfig';
import { colors } from '@/config/theme';
import { StorageData } from '@/types';
import * as storage from '@/lib/storage';

const TABS = [
  { key: 'week', label: 'Week' },
  { key: 'audhd', label: 'AuDHD' },
  { key: 'calendar', label: 'Calendar' },
  { key: 'body', label: 'Body' },
];

export default function AnalyticsScreen() {
  const [view, setView] = useState('week');
  const [data, setData] = useState<StorageData | null>(null);
  const { config } = useConfig();

  useEffect(() => {
    storage.loadAll().then(setData);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      storage.loadAll().then(setData);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!data) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.teal} />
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

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 40 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream },
});
