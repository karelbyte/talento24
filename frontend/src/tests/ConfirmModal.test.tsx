import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import ConfirmModal from "../components/ConfirmModal";

describe("ConfirmModal", () => {
  const defaultProps = {
    title: "Eliminar usuario",
    message: "¿Estás seguro?",
    onConfirm: vi.fn(),
    onCancel: vi.fn(),
  };

  it("renderiza título y mensaje", () => {
    render(<ConfirmModal {...defaultProps} />);

    expect(screen.getByText("Eliminar usuario")).toBeInTheDocument();
    expect(screen.getByText("¿Estás seguro?")).toBeInTheDocument();
  });

  it("llama onConfirm al hacer click en Eliminar", () => {
    render(<ConfirmModal {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Eliminar" }));
    expect(defaultProps.onConfirm).toHaveBeenCalledTimes(1);
  });

  it("llama onCancel al hacer click en Cancelar", () => {
    render(<ConfirmModal {...defaultProps} />);

    fireEvent.click(screen.getByRole("button", { name: "Cancelar" }));
    expect(defaultProps.onCancel).toHaveBeenCalledTimes(1);
  });
});
