import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import { colors, fonts, fontSizes, spacing, borderRadius, shadows } from '../../../src/config/theme';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';

const notificationTypes = [
  { key: 'bookingConfirmations', label: 'Booking Confirmations', desc: 'When your booking is confirmed' },
  { key: 'reminders', label: 'Clean Reminders', desc: 'Before your scheduled clean' },
  { key: 'statusUpdates', label: 'Status Updates', desc: 'When your cleaner is on the way' },
  { key: 'chatMessages', label: 'Chat Messages', desc: 'New messages from Scoop & Go' },
  { key: 'marketing', label: 'Offers & News', desc: 'Special offers and updates' },
];

export default function NotificationsScreen() {
  const [prefs, setPrefs] = useState({
    bookingConfirmations: true,
    reminders: true,
    statusUpdates: true,
    chatMessages: true,
    marketing: false,
  });

  const toggle = (key: string) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
    // TODO: Update Firestore user preferences
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        <Text style={styles.title}>Notification Preferences</Text>
        <View style={styles.list}>
          {notificationTypes.map((n) => (
            <View key={n.key} style={styles.item}>
              <View style={styles.itemText}>
                <Text style={styles.itemLabel}>{n.label}</Text>
                <Text style={styles.itemDesc}>{n.desc}</Text>
              </View>
              <Switch
                value={prefs[n.key as keyof typeof prefs]}
                onValueChange={() => toggle(n.key)}
                trackColor={{ false: colors.creamDark, true: colors.sageLight }}
                thumbColor={prefs[n.key as keyof typeof prefs] ? colors.forest : colors.charcoalLight}
              />
            </View>
          ))}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg },
  title: { fontFamily: fonts.heading.bold, fontSize: fontSizes['2xl'], color: colors.charcoal, marginBottom: spacing.lg },
  list: { backgroundColor: colors.white, borderRadius: borderRadius.xl, overflow: 'hidden', ...shadows.sm },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.cream },
  itemText: { flex: 1, marginRight: spacing.md },
  itemLabel: { fontFamily: fonts.body.semiBold, fontSize: fontSizes.md, color: colors.charcoal },
  itemDesc: { fontFamily: fonts.body.regular, fontSize: fontSizes.xs, color: colors.charcoalLight, marginTop: 2 },
});
