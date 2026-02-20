import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, fontSizes, spacing, borderRadius, shadows } from '../../../src/config/theme';
import { FREQUENCIES, DOG_COUNTS, TIME_SLOTS, SERVICE_AREAS } from '../../../src/config/constants';
import ScreenWrapper from '../../../src/components/layout/ScreenWrapper';
import Card from '../../../src/components/ui/Card';
import Input from '../../../src/components/ui/Input';
import Button from '../../../src/components/ui/Button';

const STEPS = ['Address', 'Dogs', 'Schedule', 'Review'];

export default function NewBookingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  // Form state
  const [address, setAddress] = useState('');
  const [postcode, setPostcode] = useState('');
  const [city, setCity] = useState('');
  const [gardenAccess, setGardenAccess] = useState('');
  const [numberOfDogs, setNumberOfDogs] = useState(1);
  const [frequency, setFrequency] = useState('weekly');
  const [timeSlot, setTimeSlot] = useState('flexible');
  const [specialInstructions, setSpecialInstructions] = useState('');

  const nextStep = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };
  const prevStep = () => {
    if (step > 0) setStep(step - 1);
    else router.back();
  };

  const handleSubmit = () => {
    // TODO: Create booking in Firestore
    Alert.alert(
      'Booking Requested! 🎉',
      "We've received your booking request. We'll confirm your clean shortly.",
      [{ text: 'OK', onPress: () => router.back() }]
    );
  };

  return (
    <ScreenWrapper>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={prevStep}>
            <Ionicons name="arrow-back" size={24} color={colors.charcoal} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Book a Clean</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Progress */}
        <View style={styles.progress}>
          {STEPS.map((s, i) => (
            <View key={s} style={styles.progressStep}>
              <View
                style={[
                  styles.progressDot,
                  i <= step && styles.progressDotActive,
                ]}
              >
                {i < step ? (
                  <Ionicons name="checkmark" size={14} color={colors.white} />
                ) : (
                  <Text style={[styles.progressNum, i <= step && styles.progressNumActive]}>
                    {i + 1}
                  </Text>
                )}
              </View>
              <Text style={[styles.progressLabel, i <= step && styles.progressLabelActive]}>
                {s}
              </Text>
            </View>
          ))}
        </View>

        {/* Step Content */}
        {step === 0 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Where's the clean?</Text>
            <Text style={styles.stepSub}>Enter your address details</Text>
            <Input
              label="Street Address"
              placeholder="123 Example Street"
              value={address}
              onChangeText={setAddress}
              required
            />
            <Input
              label="Postcode"
              placeholder="CH43 1AB"
              value={postcode}
              onChangeText={setPostcode}
              autoCapitalize="characters"
              required
            />
            <Input
              label="Town / City"
              placeholder="Select your area"
              value={city}
              onChangeText={setCity}
              required
            />
            <Input
              label="Garden Access Notes"
              placeholder="e.g. Side gate, key under mat"
              value={gardenAccess}
              onChangeText={setGardenAccess}
            />
          </View>
        )}

        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>How many dogs?</Text>
            <Text style={styles.stepSub}>Select the number of dogs at this property</Text>
            <View style={styles.optionGrid}>
              {DOG_COUNTS.map((dc) => (
                <TouchableOpacity
                  key={dc.value}
                  style={[
                    styles.optionCard,
                    numberOfDogs === dc.value && styles.optionCardActive,
                  ]}
                  onPress={() => setNumberOfDogs(dc.value)}
                >
                  <Text style={styles.optionEmoji}>
                    {'🐕'.repeat(Math.min(dc.value, 3))}{dc.value >= 4 ? '+' : ''}
                  </Text>
                  <Text
                    style={[
                      styles.optionLabel,
                      numberOfDogs === dc.value && styles.optionLabelActive,
                    ]}
                  >
                    {dc.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>When & how often?</Text>
            <Text style={styles.stepSub}>Choose your service frequency and preferred time</Text>

            <Text style={styles.fieldLabel}>Frequency</Text>
            <View style={styles.optionList}>
              {FREQUENCIES.map((f) => (
                <TouchableOpacity
                  key={f.value}
                  style={[
                    styles.listOption,
                    frequency === f.value && styles.listOptionActive,
                  ]}
                  onPress={() => setFrequency(f.value)}
                >
                  <Text
                    style={[
                      styles.listOptionText,
                      frequency === f.value && styles.listOptionTextActive,
                    ]}
                  >
                    {f.label}
                  </Text>
                  {frequency === f.value && (
                    <Ionicons name="checkmark-circle" size={22} color={colors.forest} />
                  )}
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Preferred Time</Text>
            <View style={styles.optionList}>
              {TIME_SLOTS.map((t) => (
                <TouchableOpacity
                  key={t.value}
                  style={[
                    styles.listOption,
                    timeSlot === t.value && styles.listOptionActive,
                  ]}
                  onPress={() => setTimeSlot(t.value)}
                >
                  <Text
                    style={[
                      styles.listOptionText,
                      timeSlot === t.value && styles.listOptionTextActive,
                    ]}
                  >
                    {t.label}
                  </Text>
                  {timeSlot === t.value && (
                    <Ionicons name="checkmark-circle" size={22} color={colors.forest} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Review your booking</Text>
            <Text style={styles.stepSub}>Check the details below are correct</Text>

            <Card variant="outlined" padding="lg" style={styles.reviewCard}>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewLabel}>Address</Text>
                <Text style={styles.reviewValue}>{address || 'Not set'}, {postcode}</Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewLabel}>Dogs</Text>
                <Text style={styles.reviewValue}>{numberOfDogs} dog{numberOfDogs > 1 ? 's' : ''}</Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewLabel}>Frequency</Text>
                <Text style={styles.reviewValue}>
                  {FREQUENCIES.find((f) => f.value === frequency)?.label}
                </Text>
              </View>
              <View style={styles.reviewRow}>
                <Text style={styles.reviewLabel}>Time Slot</Text>
                <Text style={styles.reviewValue}>
                  {TIME_SLOTS.find((t) => t.value === timeSlot)?.label}
                </Text>
              </View>
            </Card>

            <Input
              label="Special Instructions (Optional)"
              placeholder="Anything we should know about your garden?"
              value={specialInstructions}
              onChangeText={setSpecialInstructions}
              multiline
              numberOfLines={3}
              containerStyle={{ marginTop: spacing.md }}
            />
          </View>
        )}

        {/* Navigation Buttons */}
        <View style={styles.navButtons}>
          {step < STEPS.length - 1 ? (
            <Button title="Continue" onPress={nextStep} fullWidth size="lg" />
          ) : (
            <Button title="Submit Booking Request" onPress={handleSubmit} fullWidth size="lg" />
          )}
        </View>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  headerTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes.xl,
    color: colors.charcoal,
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  progressStep: {
    alignItems: 'center',
    flex: 1,
  },
  progressDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.creamDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  progressDotActive: {
    backgroundColor: colors.forest,
  },
  progressNum: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes.xs,
    color: colors.charcoalLight,
  },
  progressNumActive: {
    color: colors.white,
  },
  progressLabel: {
    fontFamily: fonts.body.medium,
    fontSize: 10,
    color: colors.charcoalLight,
  },
  progressLabelActive: {
    color: colors.forest,
    fontFamily: fonts.body.bold,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontFamily: fonts.heading.bold,
    fontSize: fontSizes['2xl'],
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  stepSub: {
    fontFamily: fonts.body.regular,
    fontSize: fontSizes.md,
    color: colors.charcoalLight,
    marginBottom: spacing.lg,
  },
  optionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  optionCard: {
    width: '48%',
    padding: spacing.md,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.white,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.sageLight + '40',
    ...shadows.sm,
  },
  optionCardActive: {
    borderColor: colors.forest,
    backgroundColor: colors.forest + '08',
  },
  optionEmoji: {
    fontSize: 28,
    marginBottom: spacing.sm,
  },
  optionLabel: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
  },
  optionLabelActive: {
    color: colors.forest,
  },
  fieldLabel: {
    fontFamily: fonts.heading.semiBold,
    fontSize: fontSizes.md,
    color: colors.charcoal,
    marginBottom: spacing.sm,
    marginTop: spacing.md,
  },
  optionList: {
    gap: spacing.sm,
  },
  listOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.sageLight + '40',
  },
  listOptionActive: {
    borderColor: colors.forest,
    backgroundColor: colors.forest + '08',
  },
  listOptionText: {
    fontFamily: fonts.body.medium,
    fontSize: fontSizes.md,
    color: colors.charcoalLight,
  },
  listOptionTextActive: {
    color: colors.forest,
    fontFamily: fonts.body.bold,
  },
  reviewCard: {
    gap: spacing.md,
  },
  reviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  reviewLabel: {
    fontFamily: fonts.body.medium,
    fontSize: fontSizes.sm,
    color: colors.charcoalLight,
  },
  reviewValue: {
    fontFamily: fonts.body.bold,
    fontSize: fontSizes.sm,
    color: colors.charcoal,
    textAlign: 'right',
    maxWidth: '60%',
  },
  navButtons: {
    marginTop: spacing.lg,
    paddingBottom: spacing.md,
  },
});
