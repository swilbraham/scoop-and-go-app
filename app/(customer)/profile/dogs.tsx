import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import EmptyState from '../../../src/components/ui/EmptyState';

export default function DogsScreen() {
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>My Dogs</Text>
        <EmptyState emoji="🐕" title="No Dogs Added" description="Add your dogs so we can provide the best service." actionLabel="Add a Dog" onAction={() => {}} />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
});
