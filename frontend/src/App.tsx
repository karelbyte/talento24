import { useState } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-600 shadow">
        <div className="mx-auto max-w-7xl px-4 py-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">Registro de Usuarios</h1>
          <button
            onClick={() => setShowModal(true)}
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 transition-colors"
          >
            Nuevo Usuario
          </button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <UserList />
      </main>

      {showModal && <UserForm onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default App;
