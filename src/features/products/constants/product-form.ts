import type { FormInput } from "../../../types";

export type ProductFormValues = {
  name: string;
  price: string;
  category: string;
  description: string;
  initial_quantity: string;
};

type ProductField = FormInput<ProductFormValues> & {
  id: keyof ProductFormValues;
};

export const fields: ProductField[] = [
  {
    id: "name",
    name: "name",
    label: "Name",
    type: "text",
    maxLength: 255,
    required: true,
    placeholder: "Enter product name",
    validation: {
      required: "Product name is required",
      maxLength: {
        value: 255,
        message: "Name cannot exceed 255 characters",
      },
    },
  },
  {
    id: "price",
    name: "price",
    label: "Price",
    type: "text",
    maxLength: 30,
    required: true,
    placeholder: "Enter product price",
    validation: {
      required: "Product price is required",
      maxLength: {
        value: 30,
        message: "Price cannot exceed 30 characters",
      },
    },
  },
  {
    id: "category",
    name: "category",
    label: "Category",
    type: "text",
    maxLength: 100,
    required: false,
    placeholder: "Enter product category",
    validation: {
      maxLength: {
        value: 100,
        message: "Category cannot exceed 100 characters",
      },
    },
  },
  {
    id: "description",
    name: "description",
    label: "Description",
    type: "textarea",
    maxLength: 2000,
    required: false,
    placeholder: "Enter product description",
    validation: {
      maxLength: {
        value: 2000,
        message: "Description cannot exceed 2000 characters",
      },
    },
  },
  {
    id: "initial_quantity",
    name: "initial_quantity",
    label: "Initial Quantity",
    type: "number",
    required: true,
    placeholder: "Enter initial quantity",
    min: 0,
    max: 2147483647,
    step: 1,
    validation: {
      required: "Initial quantity is required",
      min: {
        value: 0,
        message: "Quantity cannot be negative",
      },
      max: {
        value: 2147483647,
        message: "Quantity is too large",
      },
      validate: (value) =>
        Number.isInteger(Number(value)) || "Quantity must be a whole number",
    },
  },
];
