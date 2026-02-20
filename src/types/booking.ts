import { Timestamp, GeoPoint } from 'firebase/firestore';

export type BookingStatus =
  | 'pending'
  | 'confirmed'
  | 'scheduled'
  | 'en_route'
  | 'arrived'
  | 'in_progress'
  | 'complete'
  | 'cancelled';

export type Frequency = 'weekly' | 'fortnightly' | 'one-off';
export type TimeSlot = 'morning' | 'afternoon' | 'flexible';
export type PaymentStatus = 'unpaid' | 'paid' | 'refunded';

export interface BookingAddress {
  line1: string;
  city: string;
  postcode: string;
  gardenAccess: string | null;
  location: GeoPoint | null;
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  addressId: string;
  address: BookingAddress;
  numberOfDogs: number;
  dogNames: string[];
  frequency: Frequency;
  status: BookingStatus;
  scheduledDate: Timestamp;
  scheduledTimeSlot: TimeSlot;
  specialInstructions: string | null;
  assignedStaffId: string | null;
  assignedStaffName: string | null;
  staffNotes: string | null;
  completionPhotos: string[];
  completedAt: Timestamp | null;
  price: number; // in pence (GBP)
  paymentStatus: PaymentStatus;
  paymentIntentId: string | null;
  invoiceId: string | null;
  isRecurring: boolean;
  recurringParentId: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Form data for creating a new booking
export interface NewBookingData {
  addressId: string;
  numberOfDogs: number;
  dogIds: string[];
  frequency: Frequency;
  scheduledDate: Date;
  scheduledTimeSlot: TimeSlot;
  specialInstructions: string;
}
