import { create } from 'zustand';
import axios       from 'axios';

export const useAuthStore = create((set, get) => ({
  user:         null,
  subscription: null,
  loading:      true,
  initialized:  false,

  // Fetch current user from /api/auth/me
  init: async () => {
    if (get().initialized) return;
    try {
      const { data } = await axios.get('/api/auth/me');
      set({
        user:         data.user,
        subscription: data.subscription,
        loading:      false,
        initialized:  true,
      });
    } catch {
      set({ user: null, subscription: null, loading: false, initialized: true });
    }
  },

  setUser: (user, subscription) => set({ user, subscription }),

  logout: async () => {
    try {
      await axios.post('/api/auth/logout');
    } catch {}
    set({ user: null, subscription: null, initialized: false });
    window.location.href = '/login';
  },

  // Computed helpers
  isLoggedIn:      () => !!get().user,
  hasSubscription: () => {
    const sub = get().subscription;
    return sub && ['trialing', 'active'].includes(sub.status);
  },
}));