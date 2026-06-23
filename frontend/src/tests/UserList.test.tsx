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
        { id: 1, name: "Karel Puerto", email: "karelpuerto78@gmail.com", age: 40, country: "Mexico" },
      ],
      loading: false,
      error: null,
    });

    render(<UserList />);

    expect(screen.getByText("Karel Puerto")).toBeInTheDocument();
    expect(screen.getByText("karelpuerto78@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("40")).toBeInTheDocument();
    expect(screen.getByText("Mexico")).toBeInTheDocument();
  });

  it("muestra el botón Nuevo Usuario cuando hay usuarios", () => {
    useUserStore.setState({
      users: [
        { id: 1, name: "Karel Puerto", email: "karelpuerto78@gmail.com", age: 40, country: "México" },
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
