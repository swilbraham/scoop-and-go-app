import { Timestamp } from 'firebase/firestore';

export type MessageType = 'text' | 'image' | 'system';

export interface Conversation {
  id: string;
  customerId: string;
  customerName: string;
  customerAvatarUrl: string | null;
  staffIds: string[];
  lastMessage: {
    text: string;
    senderId: string;
    sentAt: Timestamp;
    type: MessageType;
  };
  unreadByCustomer: number;
  unreadByStaff: number;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'customer' | 'staff';
  text: string;
  type: MessageType;
  imageUrl: string | null;
  readBy: string[];
  createdAt: Timestamp;
}
