import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../../config/theme';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export default function Logo({ size = 'md', showSubtitle = true }: LogoProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.paw, pawSizes[size]]}>🐾</Text>
      <View>
        <Text style={[styles.name, nameSizes[size]]}>Scoop & Go</Text>
        {showSubtitle && (
          <Text style={[styles.subtitle, subtitleSizes[size]]}>
            DOG WASTE REMOVAL
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paw: {},
  name: {
    fontFamily: fonts.heading.bold,
    color: colors.forest,
  },
  subtitle: {
    fontFamily: fonts.body.medium,
    color: colors.sageDark,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
});

const pawSizes = StyleSheet.create({
  sm: { fontSize: 24, marginRight: spacing.sm },
  md: { fontSize: 32, marginRight: spacing.sm },
  lg: { fontSize: 48, marginRight: spacing.md },
});

const nameSizes = StyleSheet.create({
  sm: { fontSize: fontSizes.lg },
  md: { fontSize: fontSizes['2xl'] },
  lg: { fontSize: fontSizes['3xl'] },
});

const subtitleSizes = StyleSheet.create({
  sm: { fontSize: 8 },
  md: { fontSize: 10 },
  lg: { fontSize: 12 },
});
