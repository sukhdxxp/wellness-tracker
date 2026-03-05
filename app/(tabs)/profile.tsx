import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuthContext } from '@/components/AuthProvider';
import { LoginCard } from '@/components/profile/LoginCard';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { RoutineEditor } from '@/components/profile/RoutineEditor';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SaveButton } from '@/components/ui/SaveButton';
import { TabErrorBoundary } from '@/components/ui/ErrorBoundary';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { colors, fonts, spacing } from '@/config/theme';
import { exportAll, importAll, pickFile } from '@/lib/exportImport';
import { BodyGoalsEditor } from '@/components/profile/BodyGoalsEditor';
import { RoutineBlock } from '@/types';

function ProfileScreenContent() {
  const { isGuest } = useAuthContext();
  const { config, updateConfig } = useConfig();
  const { showToast } = useToast();

  const handleExport = async () => {
    await exportAll();
    showToast('Backup exported!');
  };

  const handleImport = async () => {
    try {
      const json = await pickFile();
      await importAll(json);
      showToast('Backup imported! Restart app to see changes.');
    } catch (e: any) {
      if (e.message !== 'No file selected') showToast('Import failed');
    }
  };

  const handleRoutineChange = (blocks: RoutineBlock[]) => {
    updateConfig({ ...config, routineBlocks: blocks });
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {isGuest ? <LoginCard /> : <ProfileCard />}

      <SectionHeader title="Body Goals" />
      <BodyGoalsEditor
        baseline={config.bodyBaseline}
        onChange={(updated) => updateConfig({ ...config, bodyBaseline: updated })}
      />

      <SectionHeader title="Daily Routine" />
      <RoutineEditor blocks={config.routineBlocks} onChange={handleRoutineChange} />

      <SectionHeader title="Data Management" />
      <View style={styles.section}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={handleExport} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel="Export backup">
            <Text style={styles.btnText}>Export Backup</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnOutline]} onPress={handleImport} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel="Import backup">
            <Text style={[styles.btnText, { color: colors.teal }]}>Import Backup</Text>
          </TouchableOpacity>
        </View>
      </View>

      {isGuest && (
        <Text style={styles.footer}>
          Guest mode — data is stored on this device only.
        </Text>
      )}
    </ScrollView>
  );
}

export default function ProfileScreen() {
  return (
    <TabErrorBoundary fallbackTitle="Could not load profile">
      <ProfileScreenContent />
    </TabErrorBoundary>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 80 },
  section: {
    marginHorizontal: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: colors.teal,
    alignItems: 'center',
  },
  btnOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: colors.teal,
  },
  btnText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.white,
  },
  footer: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
