import { User, UserFormData } from "../types/user";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export async function createUser(data: UserFormData): Promise<User> {
  const response = await fetch(`${API_URL}/users/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      age: parseInt(data.age),
      country: data.country,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Error al crear usuario");
  }

  return response.json();
}

export async function fetchUsers(
  search?: string,
  country?: string
): Promise<User[]> {
  const params = new URLSearchParams();
  if (search) params.append("search", search);
  if (country) params.append("country", country);

  const queryString = params.toString();
  const url = `${API_URL}/users/${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Error al obtener usuarios");
  }

  return response.json();
}

export async function deleteUser(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/users/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Error al eliminar usuario");
  }
}
