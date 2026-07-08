import { create } from 'zustand';

const useUIStore = create((set) => ({
  isLoading: false,
  loadingMessage: '',
  skeletonLoading: false,
  pageTransition: false,
  theme: 'light',
  modal: null,

  setLoading: (loading, message = '') => {
    set({ isLoading: loading, loadingMessage: message });
  },

  setSkeletonLoading: (loading) => {
    set({ skeletonLoading: loading });
  },

  setPageTransition: (loading) => {
    set({ pageTransition: loading });
  },

  toggleTheme: () => {
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    }));
  },

  openModal: (modal) => set({ modal }),

  closeModal: () => set({ modal: null }),

  reset: () => {
    set({
      isLoading: false,
      loadingMessage: '',
      skeletonLoading: false,
      pageTransition: false,
      modal: null,
    });
  },
}));

export default useUIStore;