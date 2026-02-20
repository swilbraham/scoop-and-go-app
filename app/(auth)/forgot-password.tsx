import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, fontSizes, spacing } from '../../src/config/theme';
import { resetPassword } from '../../src/services/auth';
import ScreenWrapper from '../../src/components/layout/ScreenWrapper';
import Input from '../../src/components/ui/Input';
import Button from '../../src/components/ui/Button';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleReset = async () => {
    if (!email.trim()) {
      Alert.alert('Missing Email', 'Please enter your email address.');
      return;
    }

    setLoading(true);
    try {
      await resetPassword(email.trim());
      setSent(true);
    } catch (error: any) {
      Alert.alert(
        'Error',
        'Unable to send reset email. Please check your email address and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.emoji}>{sent ? '✅' : '🔒'}</Text>
          <Text style={styles.title}>
            {sent ? 'Check Your Email' : 'Reset Password'}
          </Text>
          <Text style={styles.description}>
            {sent
              ? `We've sent a password reset link to ${email}. Check your inbox and follow the instructions.`
              : "Enter your email address and we'll send you a link to reset your password."}
          </Text>

          {!sent ? (
            <View style={styles.form}>
              <Input
                label="Email Address"
                placeholder="john@example.com"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                required
              />
              <Button
                title="Send Reset Link"
                onPress={handleReset}
                loading={loading}
                fullWidth
                size="lg"
              />
            </View>
          ) : (
            <Button
              title="Back to Login"
              onPress={() => router.replace('/(auth)/login')}
              fullWidth
              size="lg"
              style={styles.backToLogin}
            />
          )}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  backButton: {
    paddingVertical: spacing.md,
  },
  backText: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.md,
    color: colors.forest,
  },
  content: {
    alignItems: 'center',
    marginTop: spacing['2xl'],
  },
  emoji: {
    fontSize: 64,
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes['2xl'],
    color: colors.charcoal,
    marginBottom: spacing.md,
  },
  description: {
    fontFamily: fonts.body.regular,
    fontSize: fontSizes.md,
    color: colors.charcoalLight,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
    marginBottom: spacing.xl,
  },
  form: {
    width: '100%',
  },
  backToLogin: {
    marginTop: spacing.md,
  },
});
