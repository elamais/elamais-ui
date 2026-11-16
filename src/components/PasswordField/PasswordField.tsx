import { useEffect, useId, useRef, useState } from "react";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { Icon } from "../Icon";
import { TextField, type TextFieldProps } from "../TextField";
import "./password-field.css";

export interface PasswordFieldProps
  extends Omit<TextFieldProps, "type" | "endAdornment"> {
  /** Accessible name of the show/hide toggle (its pressed state says which). */
  toggleLabel?: string;
}

/**
 * Password input with a show/hide toggle inside the field. It always starts
 * hidden and hides again when its form is submitted, so the browser never
 * stores the value as plain text and password managers see a password field
 * at load and at submit. `name` and `autoComplete` reach the input untouched.
 */
export function PasswordField({
  toggleLabel = "Mostrar senha",
  id,
  disabled,
  ...rest
}: PasswordFieldProps) {
  const autoId = useId();
  const inputId = id ?? `ela-passwordfield-${autoId}`;
  const [visible, setVisible] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const hideOnSubmit = (event: Event) => {
      if ((event.target as Node).contains(toggleRef.current)) setVisible(false);
    };
    document.addEventListener("submit", hideOnSubmit, true);
    return () => document.removeEventListener("submit", hideOnSubmit, true);
  }, []);

  return (
    <TextField
      {...rest}
      id={inputId}
      disabled={disabled}
      type={visible ? "text" : "password"}
      endAdornment={
        <button
          ref={toggleRef}
          type="button"
          className="ela-passwordfield__toggle"
          aria-label={toggleLabel}
          aria-pressed={visible}
          aria-controls={inputId}
          disabled={disabled}
          onClick={() => setVisible((current) => !current)}
        >
          <Icon icon={visible ? faEyeSlash : faEye} />
        </button>
      }
    />
  );
}
