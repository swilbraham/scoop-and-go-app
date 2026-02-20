import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';

export default function JobDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Job Details</Text>
        <Text style={styles.sub}>Job ID: {id}</Text>
        {/* TODO: Status transition buttons, notes, photo capture */}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal },
  sub: { fontFamily: fonts.body.regular, fontSize: fontSizes.sm, color: colors.charcoalLight, marginTop: spacing.sm },
});
