import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useUIStore = create(
  persist(
    (set, get) => ({
      // Loading states
      isLoading: false,
      loadingMessage: '',
      skeletonLoading: false,
      pageTransition: false,
      
      // Theme
      theme: 'light',
      
      // Modal
      modal: null,
      modalProps: null,
      
      // Toast
      toastMessage: null,
      toastType: 'info',

      // Set loading with message
      setLoading: (isLoading, message = '') => {
        set({ 
          isLoading, 
          loadingMessage: isLoading ? message : '' 
        });
      },

      // Show loading with custom message
      showLoading: (message = 'Loading...') => {
        set({ 
          isLoading: true, 
          loadingMessage: message 
        });
      },

      // Hide loading
      hideLoading: () => {
        set({ 
          isLoading: false, 
          loadingMessage: '' 
        });
      },

      // Skeleton loading
      setSkeletonLoading: (skeletonLoading) => {
        set({ skeletonLoading });
      },

      // Page transition
      setPageTransition: (pageTransition) => {
        set({ pageTransition });
      },

      // Theme management
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          // Apply theme to document
          document.documentElement.className = newTheme;
          localStorage.setItem('theme', newTheme);
          return { theme: newTheme };
        });
      },

      setTheme: (theme) => {
        if (theme === 'light' || theme === 'dark') {
          document.documentElement.className = theme;
          localStorage.setItem('theme', theme);
          set({ theme });
        }
      },

      initializeTheme: () => {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.className = savedTheme;
        set({ theme: savedTheme });
      },

      // Modal management
      openModal: (modal, props = null) => {
        set({ modal, modalProps: props });
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
      },

      closeModal: () => {
        set({ modal: null, modalProps: null });
        // Restore body scroll
        document.body.style.overflow = '';
      },

      // Toast management
      showToast: (message, type = 'info') => {
        set({ toastMessage: message, toastType: type });
        // Auto-hide toast after 3 seconds
        setTimeout(() => {
          set({ toastMessage: null, toastType: 'info' });
        }, 3000);
      },

      clearToast: () => {
        set({ toastMessage: null, toastType: 'info' });
      },

      // Reset UI
      reset: () => {
        set({
          isLoading: false,
          loadingMessage: '',
          skeletonLoading: false,
          pageTransition: false,
          modal: null,
          modalProps: null,
          toastMessage: null,
          toastType: 'info',
        });
        document.body.style.overflow = '';
      },
    }),
    {
      name: 'ui-storage',
      partialize: (state) => ({
        theme: state.theme,
      }),
    }
  )
);

export default useUIStore;