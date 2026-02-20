import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import { useAuthStore } from '../../../src/stores/authStore';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import Input from '../../../src/components/ui/Input';
import Button from '../../../src/components/ui/Button';

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const [name, setName] = useState(user?.displayName || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    // TODO: Update user profile in Firestore
    Alert.alert('Saved', 'Your profile has been updated.');
    setLoading(false);
    router.back();
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Edit Profile</Text>
        <Input label="Full Name" value={name} onChangeText={setName} required />
        <Input label="Phone Number" value={phone} onChangeText={setPhone} keyboardType="phone-pad" required />
        <Input label="Email" value={user?.email || ''} editable={false} />
        <Button title="Save Changes" onPress={handleSave} loading={loading} fullWidth size="lg" />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
});
