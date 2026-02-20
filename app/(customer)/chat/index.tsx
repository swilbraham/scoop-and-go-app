import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts, fontSizes, spacing } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import EmptyState from '../../../src/components/ui/EmptyState';

export default function ChatListScreen() {
  // TODO: Fetch conversations from Firestore
  const conversations: any[] = [];

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Messages</Text>
        {conversations.length === 0 && (
          <EmptyState
            emoji="💬"
            title="No Messages Yet"
            description="Start a conversation with the Scoop & Go team. We're always happy to help!"
            actionLabel="Send a Message"
            onAction={() => {}}
          />
        )}
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
});
