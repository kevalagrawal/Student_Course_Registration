import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { AuthState, Student } from '../types';
import { isTokenExpired } from '../utils/jwt';

interface AuthActions {
  login: (token: string, user: Student) => void;
  logout: () => void;
  updateUser: (user: Partial<Student>) => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      login: (token, user) => {
        set({ token, user, isAuthenticated: true });
      },
      logout: () => {
        set({ token: null, user: null, isAuthenticated: false });
      },
      updateUser: (partial) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...partial } });
      },
    }),
    {
      name: 'auth-storage',
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        const token = state.token;
        if (!token || isTokenExpired(token)) {
          state.token = null;
          state.user = null;
          state.isAuthenticated = false;
        } else {
          state.isAuthenticated = true;
        }
      },
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

