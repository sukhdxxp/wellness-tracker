import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, fonts, spacing } from '@/config/theme';
import { useAuthContext } from '@/components/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';

export function LoginCard() {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const { sendMagicLink } = useAuthContext();
  const { showToast } = useToast();

  const handleSend = async () => {
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      showToast('Enter a valid email');
      return;
    }
    setSending(true);
    const { error } = await sendMagicLink(trimmed);
    setSending(false);
    if (error) {
      showToast('Failed to send link');
    } else {
      setSent(true);
      showToast('Magic link sent!');
    }
  };

  return (
    <Card>
      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>
        Enter your email to receive a magic link. No password needed.
      </Text>

      {sent ? (
        <View style={styles.sentBox}>
          <Text style={styles.sentText}>Check your email for the login link.</Text>
          <TouchableOpacity onPress={() => setSent(false)} activeOpacity={0.7}>
            <Text style={styles.resendText}>Send again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={colors.textLight}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <TouchableOpacity
            style={[styles.button, sending && styles.buttonDisabled]}
            onPress={handleSend}
            disabled={sending}
            activeOpacity={0.7}
          >
            {sending ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.buttonText}>Send Magic Link</Text>
            )}
          </TouchableOpacity>
        </>
      )}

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
    fontSize: 13,
    color: colors.textMid,
    marginBottom: spacing.md,
  },
  input: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: spacing.sm,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: colors.teal,
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    color: '#fff',
  },
  sentBox: {
    backgroundColor: colors.tealLight,
    borderRadius: 10,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  sentText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 14,
    color: colors.tealDark,
    textAlign: 'center',
    marginBottom: 8,
  },
  resendText: {
    fontFamily: fonts.bodyBold,
    fontSize: 13,
    color: colors.teal,
    textDecorationLine: 'underline',
  },
  guest: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
  },
});
