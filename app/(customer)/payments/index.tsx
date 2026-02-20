import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import Card from '../../../src/components/ui/Card';
import Button from '../../../src/components/ui/Button';
import EmptyState from '../../../src/components/ui/EmptyState';

export default function PaymentsScreen() {
  const router = useRouter();

  // TODO: Fetch saved cards and payment history
  const savedCards: any[] = [];
  const payments: any[] = [];

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Payments</Text>

        {/* Saved Cards */}
        <Text style={styles.sectionTitle}>Payment Methods</Text>
        {savedCards.length === 0 ? (
          <Card padding="lg" style={styles.noCards}>
            <Text style={styles.noCardsText}>No saved cards</Text>
            <Button
              title="Add a Card"
              onPress={() => router.push('/(customer)/payments/add-card')}
              variant="outline"
              size="sm"
            />
          </Card>
        ) : null}

        {/* Payment History */}
        <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>Payment History</Text>
        {payments.length === 0 && (
          <EmptyState
            emoji="💳"
            title="No Payments Yet"
            description="Your payment history will appear here after your first booking."
          />
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
  sectionTitle: { fontFamily: fonts.heading.semiBold, fontSize: fontSizes.lg, color: colors.charcoal, marginBottom: spacing.md },
  noCards: { alignItems: 'center', gap: spacing.md },
  noCardsText: { fontFamily: fonts.body.regular, fontSize: fontSizes.md, color: colors.charcoalLight },
});
