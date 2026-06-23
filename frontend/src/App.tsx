import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-primary-600 shadow">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <h1 className="text-3xl font-bold text-white">Registro de Usuarios</h1>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <UserForm />
          </div>
          <div className="lg:col-span-2">
            <UserList />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
