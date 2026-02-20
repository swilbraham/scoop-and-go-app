import { Timestamp } from 'firebase/firestore';

export type UserRole = 'customer' | 'staff' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone: string;
  role: UserRole;
  avatarUrl: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
  stripeCustomerId: string | null;
  fcmTokens: string[];
  notificationPreferences: NotificationPreferences;
}

export interface NotificationPreferences {
  bookingConfirmations: boolean;
  reminders: boolean;
  statusUpdates: boolean;
  chatMessages: boolean;
  marketing: boolean;
}

export interface Address {
  id: string;
  label: string;
  line1: string;
  line2: string | null;
  city: string;
  county: string;
  postcode: string;
  gardenAccess: string | null;
  isDefault: boolean;
  createdAt: Timestamp;
}

export interface DogInfo {
  id: string;
  name: string;
  breed: string | null;
  size: 'small' | 'medium' | 'large';
  notes: string | null;
  createdAt: Timestamp;
}
