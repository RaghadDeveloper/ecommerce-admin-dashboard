import type { ComponentType, HTMLInputTypeAttribute, SVGProps } from "react";
import type {
  FieldPath,
  FieldValues,
  Path,
  RegisterOptions,
} from "react-hook-form";

export interface FormInput<T extends FieldValues> {
  name: Path<T>;
  label: string;
  type: HTMLInputTypeAttribute | "textarea";
  placeholder: string;
  validation?: RegisterOptions<T>;
  maxLength?: number;
  min?: number;
  max?: number;
  step?: number;
  required?: boolean;
}

export interface ServerValidationErrors<T extends FieldValues> {
  errors?: Partial<Record<FieldPath<T>, string>>;
  message?: string;
}

export type IconType = ComponentType<SVGProps<SVGSVGElement>>;
