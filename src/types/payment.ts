import { Timestamp } from 'firebase/firestore';

export type PaymentMethodStatus = 'pending' | 'succeeded' | 'failed' | 'refunded';
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue';

export interface Payment {
  id: string;
  customerId: string;
  bookingId: string;
  stripePaymentIntentId: string;
  stripeInvoiceId: string | null;
  amount: number; // in pence
  currency: 'gbp';
  status: PaymentMethodStatus;
  paymentMethod: {
    type: 'card';
    last4: string;
    brand: string;
  };
  description: string;
  receiptUrl: string | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Invoice {
  id: string;
  customerId: string;
  bookingIds: string[];
  paymentId: string | null;
  invoiceNumber: string;
  amount: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
  dueDate: Timestamp;
  paidAt: Timestamp | null;
  lineItems: InvoiceLineItem[];
  createdAt: Timestamp;
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface SavedCard {
  id: string;
  brand: string;
  last4: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
}
