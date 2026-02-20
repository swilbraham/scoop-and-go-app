import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, fontSizes, spacing, borderRadius, shadows } from '../../src/config/theme';
import { useAuthStore } from '../../src/stores/authStore';
import ScreenWrapper from '../../src/components/layout/ScreenWrapper';
import Card from '../../src/components/ui/Card';
import Button from '../../src/components/ui/Button';
import Badge from '../../src/components/ui/Badge';

export default function CustomerHomeScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const firstName = user?.displayName?.split(' ')[0] || 'there';

  // TODO: Replace with real data from useBookings hook
  const nextClean = null; // Will be the next upcoming booking
  const daysUntilClean = 3; // Placeholder

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {firstName} 👋</Text>
            <Text style={styles.subGreeting}>Welcome back to Scoop & Go</Text>
          </View>
          <TouchableOpacity
            style={styles.notifButton}
            onPress={() => {}}
          >
            <Ionicons name="notifications-outline" size={24} color={colors.charcoal} />
          </TouchableOpacity>
        </View>

        {/* Next Clean Countdown */}
        <Card variant="elevated" padding="lg" style={styles.countdownCard}>
          <View style={styles.countdownHeader}>
            <Text style={styles.pawEmoji}>🐾</Text>
            <Text style={styles.countdownLabel}>Next Clean</Text>
          </View>
          {nextClean ? (
            <>
              <Text style={styles.countdownDays}>{daysUntilClean}</Text>
              <Text style={styles.countdownUnit}>days to go</Text>
              <View style={styles.countdownMeta}>
                <Badge status="scheduled" />
                <Text style={styles.countdownDate}>Friday, 28 February</Text>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.noCleanText}>No upcoming cleans</Text>
              <Text style={styles.noCleanSub}>
                Book your first clean and let us handle the dirty work!
              </Text>
            </>
          )}
          <Button
            title={nextClean ? 'View Details' : 'Book a Clean'}
            onPress={() => router.push('/(customer)/bookings/new')}
            fullWidth
            style={styles.countdownButton}
          />
        </Card>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => router.push('/(customer)/bookings/new')}
          >
            <View style={[styles.quickIcon, { backgroundColor: colors.forest + '15' }]}>
              <Ionicons name="add-circle" size={28} color={colors.forest} />
            </View>
            <Text style={styles.quickLabel}>Book Clean</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => router.push('/(customer)/bookings')}
          >
            <View style={[styles.quickIcon, { backgroundColor: colors.sage + '20' }]}>
              <Ionicons name="calendar" size={28} color={colors.sage} />
            </View>
            <Text style={styles.quickLabel}>My Bookings</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => router.push('/(customer)/chat')}
          >
            <View style={[styles.quickIcon, { backgroundColor: colors.sky + '20' }]}>
              <Ionicons name="chatbubbles" size={28} color={colors.sky} />
            </View>
            <Text style={styles.quickLabel}>Message Us</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickAction}
            onPress={() => {}}
          >
            <View style={[styles.quickIcon, { backgroundColor: colors.earth + '20' }]}>
              <Ionicons name="call" size={28} color={colors.earth} />
            </View>
            <Text style={styles.quickLabel}>Call Us</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Bookings */}
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Bookings</Text>
          <TouchableOpacity onPress={() => router.push('/(customer)/bookings')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <Card style={styles.emptyRecent}>
          <Text style={styles.emptyEmoji}>📋</Text>
          <Text style={styles.emptyText}>No bookings yet</Text>
          <Text style={styles.emptySub}>
            Your booking history will appear here
          </Text>
        </Card>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  greeting: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes['2xl'],
    color: colors.charcoal,
  },
  subGreeting: {
    fontFamily: fonts.body.regular,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
    marginTop: 2,
  },
  notifButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.sm,
  },
  countdownCard: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    backgroundColor: colors.white,
  },
  countdownHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  pawEmoji: {
    fontSize: 24,
  },
  countdownLabel: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  countdownDays: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes['5xl'],
    color: colors.forest,
  },
  countdownUnit: {
    fontFamily: fonts.body.medium,
    fontSize: fontSizes.lg,
    color: colors.charcoalLight,
    marginBottom: spacing.md,
  },
  countdownMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  countdownDate: {
    fontFamily: fonts.body.semiBold,
    fontSize: fontSizes.sm,
    color: colors.charcoal,
  },
  noCleanText: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes.xl,
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  noCleanSub: {
    fontFamily: fonts.body.regular,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  countdownButton: {
    marginTop: spacing.sm,
  },
  sectionTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes.lg,
    color: colors.charcoal,
    marginBottom: spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  quickAction: {
    alignItems: 'center',
    width: '22%',
  },
  quickIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  quickLabel: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.xs,
    color: colors.charcoal,
    textAlign: 'center',
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewAll: {
    fontFamily: fonts.body.semiBold,
    fontSize: fontSizes.sm,
    color: colors.forest,
  },
  emptyRecent: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: spacing.sm,
  },
  emptyText: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.md,
    color: colors.charcoal,
  },
  emptySub: {
    fontFamily: fonts.body.regular,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
    marginTop: spacing.xs,
  },
});
