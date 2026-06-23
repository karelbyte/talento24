import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import UserForm from "../components/UserForm";

describe("UserForm", () => {
  const mockOnClose = () => {};

  it("renderiza todos los campos del formulario", () => {
    render(<UserForm onClose={mockOnClose} />);

    expect(screen.getByLabelText("Nombre")).toBeInTheDocument();
    expect(screen.getByLabelText("Correo electrónico")).toBeInTheDocument();
    expect(screen.getByLabelText("Edad")).toBeInTheDocument();
    expect(screen.getByLabelText("País")).toBeInTheDocument();
  });

  it("renderiza los botones de acción", () => {
    render(<UserForm onClose={mockOnClose} />);

    expect(screen.getByRole("button", { name: "Registrar" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancelar" })).toBeInTheDocument();
  });

  it("los campos están vacíos inicialmente", () => {
    render(<UserForm onClose={mockOnClose} />);

    expect(screen.getByLabelText("Nombre")).toHaveValue("");
    expect(screen.getByLabelText("Correo electrónico")).toHaveValue("");
    expect(screen.getByLabelText("Edad")).toHaveValue(null);
    expect(screen.getByLabelText("País")).toHaveValue("");
  });
});
