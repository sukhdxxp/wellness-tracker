import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, fonts, spacing } from '@/config/theme';
import { useAuthContext } from '@/components/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';

export function ProfileCard() {
  const { user, logout } = useAuthContext();
  const { showToast } = useToast();

  const handleLogout = async () => {
    await logout();
    showToast('Logged out');
  };

  return (
    <Card>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email ?? '—'}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Storage</Text>
        <Text style={[styles.value, { color: colors.teal }]}>Synced to cloud</Text>
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout} activeOpacity={0.7}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    marginBottom: spacing.md,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.textMid,
  },
  value: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.text,
  },
  logoutBtn: {
    marginTop: spacing.lg,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: colors.red,
    alignItems: 'center',
  },
  logoutText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: colors.red,
  },
});
