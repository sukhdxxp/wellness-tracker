import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useAuthContext } from '@/components/AuthProvider';
import { LoginCard } from '@/components/profile/LoginCard';
import { ProfileCard } from '@/components/profile/ProfileCard';
import { RoutineEditor } from '@/components/profile/RoutineEditor';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SaveButton } from '@/components/ui/SaveButton';
import { useConfig } from '@/hooks/useConfig';
import { useToast } from '@/components/ui/ToastProvider';
import { colors, fonts, spacing } from '@/config/theme';
import { exportAll, importAll, pickFile } from '@/lib/exportImport';
import { RoutineBlock } from '@/types';

export default function ProfileScreen() {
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

      <SectionHeader title="Data Management" />
      <View style={styles.section}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={handleExport} activeOpacity={0.7}>
            <Text style={styles.btnText}>Export Backup</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.btnOutline]} onPress={handleImport} activeOpacity={0.7}>
            <Text style={[styles.btnText, { color: colors.teal }]}>Import Backup</Text>
          </TouchableOpacity>
        </View>
      </View>

      <SectionHeader title="Daily Routine" />
      <RoutineEditor blocks={config.routineBlocks} onChange={handleRoutineChange} />

      {isGuest && (
        <Text style={styles.footer}>
          Guest mode — data is stored on this device only.
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.cream },
  content: { paddingBottom: 40 },
  section: {
    marginHorizontal: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 8,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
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
    fontSize: 12,
    color: '#ffffff',
  },
  footer: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
