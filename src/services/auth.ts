import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../config/firebase';
import { UserProfile, UserRole } from '../types/user';

// Register a new user
export async function registerUser(
  email: string,
  password: string,
  displayName: string,
  phone: string,
  role: UserRole = 'customer'
): Promise<UserProfile> {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(credential.user, { displayName });

  const userProfile: Omit<UserProfile, 'uid'> & { uid: string } = {
    uid: credential.user.uid,
    email,
    displayName,
    phone,
    role,
    avatarUrl: null,
    createdAt: serverTimestamp() as any,
    updatedAt: serverTimestamp() as any,
    stripeCustomerId: null,
    fcmTokens: [],
    notificationPreferences: {
      bookingConfirmations: true,
      reminders: true,
      statusUpdates: true,
      chatMessages: true,
      marketing: false,
    },
  };

  await setDoc(doc(db, 'users', credential.user.uid), userProfile);
  return userProfile as UserProfile;
}

// Sign in existing user
export async function loginUser(email: string, password: string): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  return credential.user;
}

// Sign out
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

// Send password reset email
export async function resetPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

// Get user profile from Firestore
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const docSnap = await getDoc(doc(db, 'users', uid));
  if (docSnap.exists()) {
    return { ...docSnap.data(), uid: docSnap.id } as UserProfile;
  }
  return null;
}

// Listen to auth state changes
export function onAuthChanged(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
