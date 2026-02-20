import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, fontSizes, spacing, borderRadius, shadows } from '../../src/config/theme';
import { useAuthStore } from '../../src/stores/authStore';
import ScreenWrapper from '../../src/components/layout/ScreenWrapper';
import Card from '../../src/components/ui/Card';
import Badge from '../../src/components/ui/Badge';
import EmptyState from '../../src/components/ui/EmptyState';

const today = new Date();
const days = Array.from({ length: 7 }, (_, i) => {
  const d = new Date(today);
  d.setDate(d.getDate() + i);
  return d;
});

export default function ScheduleScreen() {
  const { user } = useAuthStore();
  const [selectedDay, setSelectedDay] = useState(0);
  const firstName = user?.displayName?.split(' ')[0] || 'Team';

  // TODO: Fetch today's jobs from Firestore
  const jobs: any[] = [];

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.greeting}>Hey, {firstName} 👋</Text>
        <Text style={styles.subGreeting}>Here's your schedule</Text>

        {/* Date Selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.datePicker}>
          {days.map((d, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.dateItem, selectedDay === i && styles.dateItemActive]}
              onPress={() => setSelectedDay(i)}
            >
              <Text style={[styles.dateDay, selectedDay === i && styles.dateDayActive]}>
                {d.toLocaleDateString('en-GB', { weekday: 'short' })}
              </Text>
              <Text style={[styles.dateNum, selectedDay === i && styles.dateNumActive]}>
                {d.getDate()}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Stats */}
        <View style={styles.stats}>
          <Card padding="sm" style={styles.statCard}>
            <Text style={styles.statNum}>{jobs.length}</Text>
            <Text style={styles.statLabel}>Total Jobs</Text>
          </Card>
          <Card padding="sm" style={styles.statCard}>
            <Text style={styles.statNum}>0</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </Card>
          <Card padding="sm" style={styles.statCard}>
            <Text style={styles.statNum}>0</Text>
            <Text style={styles.statLabel}>Remaining</Text>
          </Card>
        </View>

        {/* Jobs List */}
        <Text style={styles.sectionTitle}>Today's Jobs</Text>
        {jobs.length === 0 ? (
          <EmptyState
            emoji="📋"
            title="No Jobs Today"
            description="Enjoy your day off! Jobs will appear here when they're assigned."
          />
        ) : null}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  greeting: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal },
  subGreeting: { fontFamily: fonts.body.regular, fontSize: fontSizes.md, color: colors.charcoalLight, marginBottom: spacing.lg },
  datePicker: { marginBottom: spacing.lg },
  dateItem: {
    width: 56, paddingVertical: spacing.sm, alignItems: 'center', borderRadius: borderRadius.lg,
    marginRight: spacing.sm, backgroundColor: colors.white,
  },
  dateItemActive: { backgroundColor: colors.forest },
  dateDay: { fontFamily: fonts.body.medium, fontSize: fontSizes.xs, color: colors.charcoalLight, marginBottom: 4 },
  dateDayActive: { color: colors.white + 'CC' },
  dateNum: { fontFamily: fonts.heading.bold, fontSize: fontSizes.lg, color: colors.charcoal },
  dateNumActive: { color: colors.white },
  stats: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.xl },
  statCard: { flex: 1, alignItems: 'center' },
  statNum: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.forest },
  statLabel: { fontFamily: fonts.body.medium, fontSize: fontSizes.xs, color: colors.charcoalLight },
  sectionTitle: { fontFamily: fonts.heading.bold, fontSize: fontSizes.lg, color: colors.charcoal, marginBottom: spacing.md },
});
