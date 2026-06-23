import { create } from "zustand";
import { User } from "../types/user";
import { fetchUsers, createUser } from "../services/api";
import { UserFormData } from "../types/user";

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  loadUsers: (search?: string, country?: string) => Promise<void>;
  addUser: (data: UserFormData) => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: false,
  error: null,

  loadUsers: async (search?: string, country?: string) => {
    set({ loading: true, error: null });
    try {
      const users = await fetchUsers(search, country);
      set({ users, loading: false });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("Error loading users:", message);
      set({ error: message, loading: false });
    }
  },

  addUser: async (data: UserFormData) => {
    set({ error: null });
    try {
      await createUser(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.error("Error creating user:", message);
      set({ error: message });
      throw err;
    }
  },
}));
