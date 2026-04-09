import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthUser {
  name: string;
  principal?: string;
  isAdmin: boolean;
}

interface AuthStore {
  user: AuthUser | null;
  _hasHydrated: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
  setAdmin: (isAdmin: boolean) => void;
  updateProfile: (updates: Partial<AuthUser>) => void;
  setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      _hasHydrated: false,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      setAdmin: (isAdmin) =>
        set((state) => ({
          user: state.user ? { ...state.user, isAdmin } : null,
        })),
      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),
      setHasHydrated: (hydrated) => set({ _hasHydrated: hydrated }),
    }),
    {
      name: "aks-e-bilkees-auth",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

/**
 * Returns a promise that resolves once Zustand persist has finished
 * rehydrating from localStorage. If already hydrated, resolves immediately.
 */
export function waitForHydration(): Promise<void> {
  return new Promise((resolve) => {
    // Already hydrated — resolve immediately
    if (useAuthStore.getState()._hasHydrated) {
      resolve();
      return;
    }
    // Subscribe and wait for hydration flag
    const unsub = useAuthStore.subscribe((state) => {
      if (state._hasHydrated) {
        unsub();
        resolve();
      }
    });
  });
}
