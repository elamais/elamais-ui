import type { FormEvent } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PasswordField } from "./PasswordField";

const toggle = () => screen.getByRole("button", { name: "Mostrar senha" });

describe("PasswordField", () => {
  it("starts hidden with an unpressed toggle that controls the input", () => {
    render(<PasswordField label="Senha" />);
    const input = screen.getByLabelText("Senha");
    expect(input).toHaveAttribute("type", "password");
    expect(toggle()).toHaveAttribute("type", "button");
    expect(toggle()).toHaveAttribute("aria-pressed", "false");
    expect(toggle()).toHaveAttribute("aria-controls", input.id);
  });

  it("shows and hides the password on click, keeping the value", async () => {
    const user = userEvent.setup();
    render(<PasswordField label="Senha" />);
    const input = screen.getByLabelText("Senha");
    await user.type(input, "segredo1");

    await user.click(toggle());
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveValue("segredo1");
    expect(toggle()).toHaveAttribute("aria-pressed", "true");

    await user.click(toggle());
    expect(input).toHaveAttribute("type", "password");
    expect(toggle()).toHaveAttribute("aria-pressed", "false");
  });

  it("is reachable and operable by keyboard", async () => {
    const user = userEvent.setup();
    render(<PasswordField label="Senha" />);
    const input = screen.getByLabelText("Senha");

    await user.tab();
    expect(input).toHaveFocus();
    await user.tab();
    expect(toggle()).toHaveFocus();

    await user.keyboard("{Enter}");
    expect(input).toHaveAttribute("type", "text");
    await user.keyboard(" ");
    expect(input).toHaveAttribute("type", "password");
  });

  it("hides again when its form is submitted", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordField label="Senha" />
        <button type="submit">Entrar</button>
      </form>,
    );
    await user.click(toggle());
    expect(screen.getByLabelText("Senha")).toHaveAttribute("type", "text");

    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(screen.getByLabelText("Senha")).toHaveAttribute("type", "password");
    expect(toggle()).toHaveAttribute("aria-pressed", "false");
  });

  it("stays visible when another form is submitted", async () => {
    const user = userEvent.setup();
    render(
      <>
        <PasswordField label="Senha" />
        <form onSubmit={(event) => event.preventDefault()}>
          <button type="submit">Buscar</button>
        </form>
      </>,
    );
    await user.click(toggle());
    await user.click(screen.getByRole("button", { name: "Buscar" }));
    expect(screen.getByLabelText("Senha")).toHaveAttribute("type", "text");
  });

  it("passes name, autoComplete, hint and error through to the input", () => {
    render(
      <PasswordField
        label="Nova senha"
        name="new-password"
        autoComplete="new-password"
        hint="Mínimo de 6 caracteres"
        error="As senhas não conferem."
      />,
    );
    const input = screen.getByLabelText("Nova senha");
    expect(input).toHaveAttribute("name", "new-password");
    expect(input).toHaveAttribute("autocomplete", "new-password");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input.getAttribute("aria-describedby")).toContain(
      screen.getByText("Mínimo de 6 caracteres").id,
    );
    expect(screen.getByText("As senhas não conferem.")).toBeInTheDocument();
  });

  it("uses a given id and toggle label", () => {
    render(<PasswordField label="Senha" id="pwd" toggleLabel="Exibir senha" />);
    expect(screen.getByLabelText("Senha")).toHaveAttribute("id", "pwd");
    expect(screen.getByRole("button", { name: "Exibir senha" })).toHaveAttribute(
      "aria-controls",
      "pwd",
    );
  });

  it("disables the toggle together with the field", () => {
    render(<PasswordField label="Senha" disabled />);
    expect(screen.getByLabelText("Senha")).toBeDisabled();
    expect(toggle()).toBeDisabled();
  });
});
