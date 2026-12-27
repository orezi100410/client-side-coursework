
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface AuthStore {
  token: string | null;
  user: string | null;
  login: (email: string) => void;
  logout: () => void;
}

const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      token: null,
      user: null,

      login: (email) =>
        set({
          token: `fitbook-demo-token-${Date.now()}`,
          user: email,
        }),

      logout: () =>
        set({
          token: null,
          user: null,
        }),
    }),
    {
      name: 'fitbook-auth',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAuthStore;
