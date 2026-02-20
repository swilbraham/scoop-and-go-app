import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';

export default function AddCardScreen() {
  // TODO: Stripe CardField integration (requires EAS Build)
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Add Payment Method</Text>
        <Text style={styles.info}>
          Stripe card input will be integrated here once EAS Build is configured.
          This requires a custom development client.
        </Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
  info: { fontFamily: fonts.body.regular, fontSize: fontSizes.md, color: colors.charcoalLight, lineHeight: 24 },
});
