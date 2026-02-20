import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../../src/config/theme';
import ScreenWrapper from '../../src/components/layout/ScreenWrapper';
import Card from '../../src/components/ui/Card';
import EmptyState from '../../src/components/ui/EmptyState';

export default function EarningsScreen() {
  // TODO: Fetch earnings from Firestore
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Earnings</Text>

        {/* Monthly Summary */}
        <Card variant="elevated" padding="lg" style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>This Month</Text>
          <Text style={styles.summaryAmount}>£0.00</Text>
          <Text style={styles.summaryJobs}>0 completed jobs</Text>
        </Card>

        <Text style={styles.sectionTitle}>Completed Jobs</Text>
        <EmptyState
          emoji="💰"
          title="No Earnings Yet"
          description="Complete jobs to start earning. Your payment history will appear here."
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
  summaryCard: { alignItems: 'center', marginBottom: spacing.xl, backgroundColor: colors.forest },
  summaryLabel: { fontFamily: fonts.heading.semiBold, fontSize: fontSizes.sm, color: colors.white + 'CC', textTransform: 'uppercase', letterSpacing: 1 },
  summaryAmount: { fontFamily: fonts.heading.bold, fontSize: fontSizes['4xl'], color: colors.white, marginVertical: spacing.sm },
  summaryJobs: { fontFamily: fonts.body.medium, fontSize: fontSizes.sm, color: colors.white + 'AA' },
  sectionTitle: { fontFamily: fonts.heading.bold, fontSize: fontSizes.lg, color: colors.charcoal, marginBottom: spacing.md },
});
