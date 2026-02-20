import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // TODO: Fetch booking by ID using useBooking hook
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Booking Details</Text>
        <Text style={styles.id}>Booking ID: {id}</Text>
        {/* TODO: Full booking detail with status tracker, address, staff info, etc. */}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal },
  id: { fontFamily: fonts.body.regular, fontSize: fontSizes.sm, color: colors.charcoalLight, marginTop: spacing.sm },
});
