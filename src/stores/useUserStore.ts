import { create } from "zustand";

import AuthServer from "../server/AuthServer";

import type { User, UpdateUser, UpdateUserPassword } from "../schemas/userSchemas";

/**
 * =============================================================================
 * USER STORE
 * =============================================================================
 *
 * Manages user profile operations (update, password change, account deletion).
 * The authenticated user's data itself lives in useAuthStore; this store
 * owns only the async actions and their loading/error state.
 *
 * Usage pattern:
 *   const { updateUser, isLoading, error } = useUserStore();
 *
 * After a successful updateUser call, refresh the auth store's user data via:
 *   useAuthStore.getState().getCurrentUser();
 */

// =============================================================================
// TYPES & INTERFACES
// =============================================================================

interface UserState {
  /** True while an async user operation is in progress */
  isLoading: boolean;
  /** Error message from the last failed user operation, or null */
  error: string | null;

  /**
   * Update the current user's profile.
   * @returns The updated User object
   */
  updateUser: (userData: UpdateUser) => Promise<User>;

  /**
   * Change the current user's password.
   */
  updatePassword: (passwordData: UpdateUserPassword) => Promise<void>;

  /**
   * Permanently delete a user account.
   * @param userId - The ID of the user to delete
   */
  deleteUser: (userId: string) => Promise<void>;

  /** Clears any stored error message */
  clearError: () => void;
}

// =============================================================================
// STORE IMPLEMENTATION
// =============================================================================

export const useUserStore = create<UserState>()((set) => ({
  isLoading: false,
  error: null,

  updateUser: async (userData: UpdateUser) => {
    set({ isLoading: true, error: null });
    try {
      const user = await AuthServer.updateUser({ userData });
      set({ isLoading: false });
      return user;
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error ? error.message : "Failed to update user",
      });
      throw error;
    }
  },

  updatePassword: async (passwordData: UpdateUserPassword) => {
    set({ isLoading: true, error: null });
    try {
      await AuthServer.updateUserPassword({ passwordData });
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error
            ? error.message
            : "Failed to update password",
      });
      throw error;
    }
  },

  deleteUser: async (userId: string) => {
    set({ isLoading: true, error: null });
    try {
      await AuthServer.deleteUser({ userId });
      set({ isLoading: false });
    } catch (error) {
      set({
        isLoading: false,
        error:
          error instanceof Error ? error.message : "Failed to delete user",
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));
