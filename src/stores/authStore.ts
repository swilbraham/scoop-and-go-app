import { create } from 'zustand';
import { UserProfile, UserRole } from '../types/user';

interface AuthState {
  user: UserProfile | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  role: UserRole | null;
  setUser: (user: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: true,
  isAuthenticated: false,
  role: null,
  setUser: (user) =>
    set({
      user,
      isAuthenticated: !!user,
      role: user?.role || null,
      isLoading: false,
    }),
  setLoading: (isLoading) => set({ isLoading }),
  reset: () =>
    set({
      user: null,
      isAuthenticated: false,
      role: null,
      isLoading: false,
    }),
}));
