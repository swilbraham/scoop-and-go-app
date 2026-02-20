import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors, fonts, fontSizes, borderRadius, spacing } from '../../config/theme';
import { BOOKING_STATUSES } from '../../config/constants';
import { BookingStatus } from '../../types/booking';

interface BadgeProps {
  status: BookingStatus;
  size?: 'sm' | 'md';
  style?: ViewStyle;
}

export default function Badge({ status, size = 'md', style }: BadgeProps) {
  const config = BOOKING_STATUSES[status];

  return (
    <View
      style={[
        styles.base,
        size === 'sm' ? styles.sm : styles.md,
        { backgroundColor: config.color + '20' },
        style,
      ]}
    >
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text
        style={[
          styles.text,
          size === 'sm' ? styles.textSm : styles.textMd,
          { color: config.color },
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  sm: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  md: {
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  text: {
    fontFamily: fonts.heading.semiBold,
  },
  textSm: {
    fontSize: fontSizes.xs,
  },
  textMd: {
    fontSize: fontSizes.sm,
  },
});
