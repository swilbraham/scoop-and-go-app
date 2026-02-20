import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';

export default function ChatThreadScreen() {
  const { conversationId } = useLocalSearchParams<{ conversationId: string }>();
  // TODO: Real-time chat with Firestore messages subcollection
  return (
    <ScreenWrapper scrollable={false}>
      <View style={styles.container}>
        <Text style={styles.title}>Chat</Text>
        <Text style={styles.sub}>Conversation: {conversationId}</Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes.xl, color: colors.charcoal },
  sub: { fontFamily: fonts.body.regular, fontSize: fontSizes.sm, color: colors.charcoalLight, marginTop: spacing.sm },
});
