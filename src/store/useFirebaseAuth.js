import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';
import {
  registerWithEmail,
  loginWithEmail,
  loginWithGoogle,
  loginWithGithub,
  resetPassword,
  logoutUser,
  onAuthStateChange,
} from '../config/firebase.config';

const useFirebaseAuth = create(
  persist(
    (set) => ({
      user: null,
      isLoading: true,
      isAuthenticated: false,
      error: null,

      init: () => {
        return onAuthStateChange((user) => {
          if (user) {
            set({
              user: {
                uid: user.uid,
                email: user.email,
                name: user.displayName || user.email?.split('@')[0] || 'User',
                profilePic: user.photoURL || '',
                provider: user.providerData?.[0]?.providerId || 'email',
              },
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          }
        });
      },

      register: async (email, password, name) => {
        set({ isLoading: true, error: null });
        try {
          const user = await registerWithEmail(email, password, name);
          set({
            user: {
              uid: user.uid,
              email: user.email,
              name: user.displayName || name,
              profilePic: user.photoURL || '',
              provider: 'email',
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          toast.success(`Welcome, ${name}! 🎉`);
          return user;
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message);
          throw error;
        }
      },

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const user = await loginWithEmail(email, password);
          set({
            user: {
              uid: user.uid,
              email: user.email,
              name: user.displayName || user.email?.split('@')[0] || 'User',
              profilePic: user.photoURL || '',
              provider: 'email',
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          toast.success(`Welcome back! 👋`);
          return user;
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message);
          throw error;
        }
      },

      loginWithGoogle: async () => {
        set({ isLoading: true, error: null });
        try {
          const user = await loginWithGoogle();
          set({
            user: {
              uid: user.uid,
              email: user.email,
              name: user.displayName || user.email?.split('@')[0] || 'User',
              profilePic: user.photoURL || '',
              provider: 'google.com',
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          toast.success(`Welcome, ${user.displayName || 'User'}! 🎉`);
          return user;
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message);
          throw error;
        }
      },

      loginWithGithub: async () => {
        set({ isLoading: true, error: null });
        try {
          const user = await loginWithGithub();
          set({
            user: {
              uid: user.uid,
              email: user.email,
              name: user.displayName || user.email?.split('@')[0] || 'User',
              profilePic: user.photoURL || '',
              provider: 'github.com',
            },
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
          toast.success(`Welcome, ${user.displayName || 'User'}! 🎉`);
          return user;
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message);
          throw error;
        }
      },

      forgotPassword: async (email) => {
        set({ isLoading: true, error: null });
        try {
          await resetPassword(email);
          set({ isLoading: false });
          toast.success('Password reset email sent! 📧');
          return true;
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message);
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        try {
          await logoutUser();
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
          toast.success('Logged out successfully 👋');
          return true;
        } catch (error) {
          set({ isLoading: false, error: error.message });
          toast.error(error.message);
          throw error;
        }
      },

      updateUser: (updates) => {
        set((state) => ({
          user: { ...state.user, ...updates },
        }));
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: 'firebase-auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useFirebaseAuth;