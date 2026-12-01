import { useState } from "react";
import type { FieldValues, UseFormRegister } from "react-hook-form";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

import type { FormInput } from "../types";
import ErrorMessage from "./ErrorMessage";

interface InputProps<T extends FieldValues> {
  inputData: FormInput<T>;
  register: UseFormRegister<T>;
  error?: string;
  disabled?: boolean;
}

const InputField = <T extends FieldValues>({
  inputData,
  register,
  error,
  disabled,
}: InputProps<T>) => {
  const {
    name,
    label,
    type,
    placeholder,
    validation,
    maxLength,
    min,
    max,
    step,
    required,
  } = inputData;

  const [show, setShow] = useState(false);

  const commonProps = {
    id: name,
    placeholder,
    disabled,
    maxLength,
    required,
    "aria-invalid": !!error,
    className: `input ${error ? "border-red-600" : ""}`,
    ...register(name, validation),
  };

  return (
    <div className="flex flex-col gap-1 relative">
      <label htmlFor={name}>
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      {type === "textarea" ? (
        <textarea {...commonProps} rows={4} />
      ) : (
        <input
          {...commonProps}
          type={type === "password" ? (show ? "text" : "password") : type}
          min={min}
          max={max}
          step={step}
          className={`${commonProps.className} ${
            type === "password" ? "pr-10" : ""
          }`}
        />
      )}

      {type === "password" && (
        <span
          className={`absolute right-3 top-11 text-gray-600 ${
            disabled ? "opacity-35 cursor-not-allowed" : "cursor-pointer"
          }`}
          onClick={() => {
            if (!disabled) setShow((prev) => !prev);
          }}
        >
          {show ? <FaRegEyeSlash /> : <FaRegEye />}
        </span>
      )}

      {error && <ErrorMessage error={error} />}
    </div>
  );
};

export default InputField;
