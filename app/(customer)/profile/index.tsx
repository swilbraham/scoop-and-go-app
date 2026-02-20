import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, fontSizes, spacing, borderRadius, shadows } from '../../../src/config/theme';
import { useAuthStore } from '../../../src/stores/authStore';
import { logoutUser } from '../../../src/services/auth';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import Card from '../../../src/components/ui/Card';

const menuItems = [
  { icon: 'person-outline', label: 'Edit Profile', route: '/(customer)/profile/edit-profile' },
  { icon: 'location-outline', label: 'My Addresses', route: '/(customer)/profile/addresses' },
  { icon: 'paw-outline', label: 'My Dogs', route: '/(customer)/profile/dogs' },
  { icon: 'notifications-outline', label: 'Notifications', route: '/(customer)/profile/notifications' },
  { icon: 'call-outline', label: 'Contact Us', route: null },
  { icon: 'help-circle-outline', label: 'Help & FAQ', route: null },
] as const;

export default function ProfileScreen() {
  const router = useRouter();
  const { user } = useAuthStore();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logoutUser();
        },
      },
    ]);
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>

        {/* User Info Card */}
        <Card variant="elevated" padding="lg" style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.displayName?.charAt(0)?.toUpperCase() || '?'}
            </Text>
          </View>
          <Text style={styles.userName}>{user?.displayName || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
          <Text style={styles.userPhone}>{user?.phone}</Text>
        </Card>

        {/* Menu Items */}
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={() => {
                if (item.route) router.push(item.route as any);
              }}
            >
              <View style={styles.menuLeft}>
                <Ionicons
                  name={item.icon as any}
                  size={22}
                  color={colors.forest}
                />
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.charcoalLight} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color={colors.error} />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
  userCard: { alignItems: 'center', marginBottom: spacing.xl },
  avatar: {
    width: 72, height: 72, borderRadius: 36, backgroundColor: colors.sageLight + '40',
    alignItems: 'center', justifyContent: 'center', marginBottom: spacing.md,
  },
  avatarText: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.forest },
  userName: { fontFamily: fonts.heading.bold, fontSize: fontSizes.xl, color: colors.charcoal },
  userEmail: { fontFamily: fonts.body.regular, fontSize: fontSizes.sm, color: colors.charcoalLight, marginTop: 2 },
  userPhone: { fontFamily: fonts.body.regular, fontSize: fontSizes.sm, color: colors.charcoalLight, marginTop: 2 },
  menu: { backgroundColor: colors.white, borderRadius: borderRadius.xl, overflow: 'hidden', ...shadows.sm },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.cream,
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  menuLabel: { fontFamily: fonts.body.medium, fontSize: fontSizes.md, color: colors.charcoal },
  logoutButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm,
    marginTop: spacing.xl, padding: spacing.md, borderRadius: borderRadius.lg, backgroundColor: colors.error + '10',
  },
  logoutText: { fontFamily: fonts.heading.semiBold, fontSize: fontSizes.md, color: colors.error },
  version: { fontFamily: fonts.body.regular, fontSize: fontSizes.xs, color: colors.charcoalLight, textAlign: 'center', marginTop: spacing.lg },
});
