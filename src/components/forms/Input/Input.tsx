import { Form, FormText } from "react-bootstrap";
import {
  type FieldValues,
  type Path,
  type UseFormRegister
} from "react-hook-form";

type TInputProps<T extends FieldValues> = {
  label: Path<T>;
  type: string;
  register: UseFormRegister<T>;
  name: string;
  error?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  formText?: string;
  succeded?: string;
  disabled?: boolean;
};

const Input = <T extends FieldValues>({
  label,
  type,
  register,
  name,
  error,
  onBlur,
  formText,
  succeded,
  disabled
}: TInputProps<T>) => {
  return (
    <Form.Group className="mb-3">
      <Form.Label>{label}</Form.Label>
      <Form.Control
        type={type}
        {...register(label)}
        {...(onBlur && { onBlur })}
        name={name}
        isInvalid={!!error}
        isValid={succeded ? true : false}
        disabled={disabled}
      />
      <FormText>{formText}</FormText>
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      <Form.Control.Feedback type="valid">{succeded}</Form.Control.Feedback>
    </Form.Group>
  );
};

export default Input;
