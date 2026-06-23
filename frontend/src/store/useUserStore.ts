import { create } from "zustand";
import { User } from "../types/user";
import { fetchUsers, createUser, deleteUser } from "../services/api";
import { UserFormData } from "../types/user";

interface UserState {
  users: User[];
  loading: boolean;
  error: string | null;
  loadUsers: (search?: string, country?: string) => Promise<void>;
  addUser: (data: UserFormData) => Promise<void>;
  removeUser: (id: number) => Promise<void>;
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
      const message = err instanceof Error ? err.message : "Error desconocido";
      console.error("Error al cargar usuarios:", message);
      set({ error: message, loading: false });
    }
  },

  addUser: async (data: UserFormData) => {
    set({ error: null });
    try {
      await createUser(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      console.error("Error al crear usuario:", message);
      set({ error: message });
      throw err;
    }
  },

  removeUser: async (id: number) => {
    set({ error: null });
    try {
      await deleteUser(id);
      set((state) => ({
        users: state.users.filter((user) => user.id !== id),
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      console.error("Error al eliminar usuario:", message);
      set({ error: message });
      throw err;
    }
  },
}));
