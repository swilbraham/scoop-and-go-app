import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, borderRadius, shadows, spacing } from '../../config/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  variant?: 'default' | 'elevated' | 'outlined';
  padding?: 'sm' | 'md' | 'lg';
}

export default function Card({
  children,
  style,
  variant = 'default',
  padding = 'md',
}: CardProps) {
  return (
    <View
      style={[
        styles.base,
        variantStyles[variant],
        paddingStyles[padding],
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
  },
});

const variantStyles: Record<string, ViewStyle> = {
  default: {
    backgroundColor: colors.white + 'CC',
    ...shadows.sm,
  },
  elevated: {
    backgroundColor: colors.white,
    ...shadows.md,
  },
  outlined: {
    backgroundColor: colors.white + '99',
    borderWidth: 1,
    borderColor: colors.sageLight + '66',
  },
};

const paddingStyles: Record<string, ViewStyle> = {
  sm: { padding: spacing.sm + 4 },
  md: { padding: spacing.md },
  lg: { padding: spacing.lg },
};
