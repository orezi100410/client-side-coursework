
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface UserAccount {
  email: string;
  password: string;
}

interface AuthStore {
  token: string | null;
  user: string | null;
  users: UserAccount[];
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => boolean;
  logout: () => void;
}

const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      users: [],

      login: (email, password) => {
        const account = get().users.find(
          (u) =>
            u.email.toLowerCase() === email.trim().toLowerCase() &&
            u.password === password
        );

        if (!account) return false;

        set({
          token: `fitbook-demo-token-${Date.now()}`,
          user: account.email,
        });

        return true;
      },

      register: (email, password) => {
        const normalizedEmail = email.trim().toLowerCase();

        const alreadyExists = get().users.some(
          (u) => u.email.toLowerCase() === normalizedEmail
        );

        if (alreadyExists) return false;

        set((state) => ({
          users: [
            ...state.users,
            { email: normalizedEmail, password },
          ],
          token: `fitbook-demo-token-${Date.now()}`,
          user: normalizedEmail,
        }));

        return true;
      },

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
