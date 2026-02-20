import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, fontSizes, spacing, borderRadius, shadows } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import EmptyState from '../../../src/components/ui/EmptyState';

type Tab = 'upcoming' | 'past';

export default function BookingsListScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('upcoming');

  // TODO: Replace with real data from useBookings hook
  const upcomingBookings: any[] = [];
  const pastBookings: any[] = [];

  const bookings = activeTab === 'upcoming' ? upcomingBookings : pastBookings;

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>My Bookings</Text>

        {/* Tab Switcher */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'upcoming' && styles.tabActive]}
            onPress={() => setActiveTab('upcoming')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'upcoming' && styles.tabTextActive,
              ]}
            >
              Upcoming
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'past' && styles.tabActive]}
            onPress={() => setActiveTab('past')}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === 'past' && styles.tabTextActive,
              ]}
            >
              Past
            </Text>
          </TouchableOpacity>
        </View>

        {bookings.length === 0 ? (
          <EmptyState
            emoji={activeTab === 'upcoming' ? '📅' : '📋'}
            title={
              activeTab === 'upcoming'
                ? 'No Upcoming Cleans'
                : 'No Past Bookings'
            }
            description={
              activeTab === 'upcoming'
                ? 'Book your first clean and enjoy a spotless garden!'
                : 'Your completed bookings will appear here.'
            }
            actionLabel={activeTab === 'upcoming' ? 'Book a Clean' : undefined}
            onAction={
              activeTab === 'upcoming'
                ? () => router.push('/(customer)/bookings/new')
                : undefined
            }
          />
        ) : null}
      </View>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push('/(customer)/bookings/new')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </TouchableOpacity>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  title: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes['2xl'],
    color: colors.charcoal,
    marginBottom: spacing.lg,
  },
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.creamDark,
    borderRadius: borderRadius.full,
    padding: 4,
    marginBottom: spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm + 2,
    alignItems: 'center',
    borderRadius: borderRadius.full,
  },
  tabActive: {
    backgroundColor: colors.white,
    ...shadows.sm,
  },
  tabText: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
  },
  tabTextActive: {
    color: colors.forest,
  },
  fab: {
    position: 'absolute',
    bottom: spacing.lg,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.forest,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.lg,
  },
});
