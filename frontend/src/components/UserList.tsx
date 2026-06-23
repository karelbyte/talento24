import { useEffect, useState } from "react";
import { useUserStore } from "../store/useUserStore";
import { User } from "../types/user";
import ConfirmModal from "./ConfirmModal";
import UserForm from "./UserForm";

function UserList() {
  const { users, loading, loadUsers, removeUser } = useUserStore();
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("");
  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleSearch = () => {
    loadUsers(search || undefined, country || undefined);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleClear = () => {
    setSearch("");
    setCountry("");
    loadUsers();
  };

  const handleDelete = async () => {
    if (!userToDelete) return;
    try {
      await removeUser(userToDelete.id);
    } catch {
      // error handled by store
    }
    setUserToDelete(null);
  };

  return (
    <>
      <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Listado de Usuarios</h2>
          {users.length > 0 && (
            <button
              onClick={() => setShowForm(true)}
              className="rounded-md bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 transition-colors"
            >
              Nuevo Usuario
            </button>
          )}
        </div>

        <div className="mb-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Buscar por nombre o correo..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
          />
          <input
            type="text"
            placeholder="Filtrar por país..."
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-1 focus:ring-primary-400"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSearch}
              className="rounded-md bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 transition-colors"
            >
              Buscar
            </button>
            <button
              onClick={handleClear}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Limpiar
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-sm text-gray-500 py-8">Cargando...</p>
        ) : users.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <svg className="h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="mt-4 text-lg font-medium text-gray-500">No hay usuarios registrados</p>
            <p className="mt-1 text-sm text-gray-400">Comienza agregando un nuevo usuario.</p>
            <button
              onClick={() => setShowForm(true)}
              className="mt-4 rounded-md bg-primary-500 px-4 py-2 text-sm font-medium text-white hover:bg-primary-600 transition-colors"
            >
              Agregar primer usuario
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 bg-primary-50">
                  <th className="px-4 py-3 font-medium text-gray-700">Nombre</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Correo</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Edad</th>
                  <th className="px-4 py-3 font-medium text-gray-700">País</th>
                  <th className="px-4 py-3 font-medium text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3">{user.email}</td>
                    <td className="px-4 py-3">{user.age}</td>
                    <td className="px-4 py-3">{user.country}</td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setUserToDelete(user)}
                        className="rounded-md bg-red-50 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-100 transition-colors"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && <UserForm onClose={() => setShowForm(false)} />}

      {userToDelete && (
        <ConfirmModal
          title="Eliminar usuario"
          message={`¿Estás seguro de que deseas eliminar a "${userToDelete.name}"? Esta acción no se puede deshacer.`}
          onConfirm={handleDelete}
          onCancel={() => setUserToDelete(null)}
        />
      )}
    </>
  );
}

export default UserList;
