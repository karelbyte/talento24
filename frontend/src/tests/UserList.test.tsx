import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import UserList from "../components/UserList";
import { useUserStore } from "../store/useUserStore";

describe("UserList", () => {
  beforeEach(() => {
    useUserStore.setState({ users: [], loading: false, error: null });
  });

  it("muestra empty state cuando no hay usuarios", () => {
    render(<UserList />);

    expect(screen.getByText("No hay usuarios registrados")).toBeInTheDocument();
    expect(screen.getByText("Agregar primer usuario")).toBeInTheDocument();
  });

  it("muestra la tabla cuando hay usuarios", () => {
    useUserStore.setState({
      users: [
        { id: 1, name: "Juan", email: "juan@test.com", age: 25, country: "Colombia" },
      ],
      loading: false,
      error: null,
    });

    render(<UserList />);

    expect(screen.getByText("Juan")).toBeInTheDocument();
    expect(screen.getByText("juan@test.com")).toBeInTheDocument();
    expect(screen.getByText("25")).toBeInTheDocument();
    expect(screen.getByText("Colombia")).toBeInTheDocument();
  });

  it("muestra el botón Nuevo Usuario cuando hay usuarios", () => {
    useUserStore.setState({
      users: [
        { id: 1, name: "Ana", email: "ana@test.com", age: 28, country: "México" },
      ],
      loading: false,
      error: null,
    });

    render(<UserList />);

    expect(screen.getByRole("button", { name: "Nuevo Usuario" })).toBeInTheDocument();
  });

  it("muestra estado de carga", () => {
    useUserStore.setState({ users: [], loading: true, error: null });

    render(<UserList />);

    expect(screen.getByText("Cargando...")).toBeInTheDocument();
  });

  it("muestra los campos de búsqueda", () => {
    render(<UserList />);

    expect(screen.getByPlaceholderText("Buscar por nombre o correo...")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Filtrar por país...")).toBeInTheDocument();
  });
});
