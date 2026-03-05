import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, fonts, spacing } from '@/config/theme';
import { useAuthContext } from '@/components/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';

export function LoginCard() {
  const [signing, setSigning] = useState(false);
  const { signInWithGoogle } = useAuthContext();
  const { showToast } = useToast();

  const handleGoogleSignIn = async () => {
    setSigning(true);
    const { error } = await signInWithGoogle();
    setSigning(false);
    if (error) {
      showToast('Sign in failed. Try again.');
    }
  };

  return (
    <Card>
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>
        Sign in with Google to sync your data across devices.
      </Text>

      <TouchableOpacity
        style={[styles.googleButton, signing && styles.buttonDisabled]}
        onPress={handleGoogleSignIn}
        disabled={signing}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel={signing ? 'Signing in with Google' : 'Sign in with Google'}
        accessibilityState={{ disabled: signing, busy: signing }}
      >
        {signing ? (
          <ActivityIndicator color={colors.text} size="small" />
        ) : (
          <>
            <Image
              source={{ uri: 'https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg' }}
              style={styles.googleIcon}
            />
            <Text style={styles.googleButtonText}>Sign in with Google</Text>
          </>
        )}
      </TouchableOpacity>

      <Text style={styles.guest}>
        You can also use the app as a guest — your data stays on this device.
      </Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontFamily: fonts.heading,
    fontSize: 22,
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textMid,
    lineHeight: 20,
    marginBottom: spacing.lg,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingVertical: 14,
    marginBottom: spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  googleIcon: {
    width: 20,
    height: 20,
  },
  googleButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 15,
    color: colors.text,
  },
  guest: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textLight,
    textAlign: 'center',
  },
});
