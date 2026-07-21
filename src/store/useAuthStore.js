import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import toast from 'react-hot-toast';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      isProfileLoaded: false,

      // Set loading state
      setLoading: (isLoading) => {
        set({ isLoading });
      },

      // Set user and token
      setUser: (user, token) => {
        // Store in localStorage
        if (token) localStorage.setItem('token', token);
        if (user) localStorage.setItem('user', JSON.stringify(user));
        
        set({ 
          user, 
          token, 
          isAuthenticated: !!user && !!token,
          isProfileLoaded: true,
          isLoading: false 
        });
        
        if (user?.name) {
          toast.success(`Welcome, ${user.name}! 🎉`);
        }
      },

      // Update user profile
      updateUser: (user) => {
        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
          set({ user });
          toast.success('Profile updated successfully! ✅');
        }
      },

      // Update token only
      updateToken: (token) => {
        if (token) {
          localStorage.setItem('token', token);
          set({ token });
        }
      },

      // Logout user
      logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false,
          isProfileLoaded: false,
          isLoading: false 
        });
        toast.success('Logged out successfully 👋');
        
        // Use setTimeout to avoid race conditions
        setTimeout(() => {
          window.location.href = '/';
        }, 100);
      },

      // Load profile from storage - pure function, no side effects
      loadProfileFromStorage: () => {
        const state = get();
        
        // Prevent repeated loading
        if (state.isProfileLoaded) {
          return true;
        }

        try {
          const token = localStorage.getItem('token');
          const userStr = localStorage.getItem('user');
          
          if (token && userStr) {
            const user = JSON.parse(userStr);
            set({ 
              user, 
              token, 
              isAuthenticated: true,
              isProfileLoaded: true,
              isLoading: false 
            });
            return true;
          }
          
          set({ 
            isProfileLoaded: true,
            isLoading: false 
          });
          return false;
          
        } catch (error) {
          console.error('Error loading profile:', error);
          set({ 
            isProfileLoaded: true,
            isLoading: false 
          });
          return false;
        }
      },

      // Reset auth state
      reset: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          isProfileLoaded: false,
          isLoading: false,
        });
      },

      // Check if user is authenticated
      checkAuth: () => {
        const state = get();
        return state.isAuthenticated && !!state.user && !!state.token;
      },

      // Get auth headers for API calls
      getAuthHeaders: () => {
        const state = get();
        if (state.token) {
          return {
            Authorization: `Bearer ${state.token}`,
          };
        }
        return {};
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        isProfileLoaded: state.isProfileLoaded,
      }),
    }
  )
);

export default useAuthStore;