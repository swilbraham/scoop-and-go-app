import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../../src/config/theme';
import ScreenWrapper from '../../src/components/layout/ScreenWrapper';

export default function MapScreen() {
  // TODO: Integrate react-native-maps with job markers
  return (
    <ScreenWrapper scrollable={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Route Map</Text>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.placeholderEmoji}>🗺️</Text>
          <Text style={styles.placeholderText}>
            Map view will show your daily route with job markers.
            Requires react-native-maps configuration.
          </Text>
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
  mapPlaceholder: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.creamDark, borderRadius: 24,
  },
  placeholderEmoji: { fontSize: 64, marginBottom: spacing.md },
  placeholderText: {
    fontFamily: fonts.body.regular, fontSize: fontSizes.md, color: colors.charcoalLight,
    textAlign: 'center', paddingHorizontal: spacing.xl, lineHeight: 24,
  },
});
