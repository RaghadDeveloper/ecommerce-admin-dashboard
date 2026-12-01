import type { FormInput } from "../../../types";
import type { LoginPayload } from "../types";

export const loginInputs: FormInput<LoginPayload>[] = [
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Email",
    validation: { required: "Email is required" },
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Password",
    validation: { required: "Password is required" },
  },
];
