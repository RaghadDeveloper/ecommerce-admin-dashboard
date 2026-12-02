import { useState } from "react";
import { useForm } from "react-hook-form";
import type { AxiosError } from "axios";

import Button from "./Button";
import InputField from "./InputField";
import Heading from "./Heading";

import {
  PRODUCT_IMAGE_MAX_BYTES,
  PRODUCT_IMAGE_MIME_TYPES,
} from "../utils/constants";

import { useCreateProduct } from "../features/products/hooks/useCreateProduct";
import { useRetryProductStockInitialization } from "../features/products/hooks/useRetryProductStockInitialization";
import {
  getServerErrorMessage,
  getStockInitializationFailure,
} from "../features/products/stockInitialization";
import {
  fields,
  type ProductFormValues,
} from "../features/products/constants/product-form";
import ErrorMessage from "./ErrorMessage";

type ValidationErrorResponse = {
  message?: string;
  errors?: Record<string, string[]>;
};

const initialProduct: ProductFormValues = {
  name: "",
  price: "",
  category: "",
  description: "",
  initial_quantity: "",
};

export default function ProductEditorForm({
  onCloseModal,
}: {
  onCloseModal?: () => void;
}) {
  const [image, setImage] = useState<File | undefined>();
  const [imageError, setImageError] = useState<string>();
  const [imageInputKey, setImageInputKey] = useState(0);
  const [stockInitializationFailure, setStockInitializationFailure] = useState<{
    productId: number;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<ProductFormValues>({
    defaultValues: initialProduct,
  });

  const { mutateAsync, isPending } = useCreateProduct();
  const {
    mutateAsync: retryStockInitialization,
    isPending: isRetryingStockInitialization,
  } = useRetryProductStockInitialization();

  const resetProductForm = () => {
    reset(initialProduct);
    setImage(undefined);
    setImageInputKey((prev) => prev + 1);
    setStockInitializationFailure(null);
  };

  const handleImageChange = (file?: File) => {
    setImage(file);
    setImageError(undefined);
  };

  const onSubmit = async (values: ProductFormValues) => {
    clearErrors();
    setImageError(undefined);
    setStockInitializationFailure(null);

    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      formData.append(key, value);
    });

    if (image) {
      formData.append("image", image);
    }

    try {
      await mutateAsync(formData);
      resetProductForm();
      onCloseModal?.();
    } catch (error) {
      const stockFailure = getStockInitializationFailure(error);

      if (stockFailure) {
        setStockInitializationFailure(stockFailure);
        return;
      }

      const axiosError = error as AxiosError<ValidationErrorResponse>;
      const backendErrors = axiosError.response?.data?.errors;

      if (backendErrors) {
        fields.forEach((field) => {
          const messages = backendErrors[field.name];

          if (messages?.length) {
            setError(field.name, {
              type: "server",
              message: messages.join(" "),
            });
          }
        });

        if (backendErrors.image?.length) {
          setImageError(backendErrors.image.join(" "));
        }
      }
    }
  };

  const handleRetryStockInitialization = async () => {
    if (!stockInitializationFailure) return;

    try {
      await retryStockInitialization(stockInitializationFailure.productId);
      resetProductForm();
      onCloseModal?.();
    } catch (error) {
      const message =
        getServerErrorMessage(error) ??
        "Unable to initialize product stock. Please try again.";

      setStockInitializationFailure((failure) =>
        failure ? { ...failure, message } : failure,
      );
    }
  };

  const locked =
    isPending ||
    isRetryingStockInitialization ||
    stockInitializationFailure !== null;

  return (
    <div className="space-y-4">
      <Heading as="h2">Add Product</Heading>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {fields.map((field) => (
          <InputField
            key={field.id}
            inputData={field}
            register={register}
            error={errors[field.name]?.message}
            disabled={locked}
          />
        ))}

        <div className="space-y-2">
          <label htmlFor="image">Product Image</label>

          <input
            key={imageInputKey}
            className="input"
            id="image"
            name="image"
            type="file"
            accept={PRODUCT_IMAGE_MIME_TYPES.join(",")}
            disabled={locked}
            aria-invalid={!!imageError}
            onChange={(event) => {
              const file = event.target.files?.[0];

              if (!file) {
                handleImageChange(undefined);
                return;
              }

              const isInvalid =
                file.size > PRODUCT_IMAGE_MAX_BYTES ||
                !PRODUCT_IMAGE_MIME_TYPES.includes(
                  file.type as (typeof PRODUCT_IMAGE_MIME_TYPES)[number],
                );

              if (isInvalid) {
                event.target.setCustomValidity(
                  "Select JPEG, PNG or WebP, up to 2 MiB.",
                );
                event.target.reportValidity();
                event.target.value = "";
                handleImageChange(undefined);
                return;
              }

              event.target.setCustomValidity("");
              handleImageChange(file);
            }}
          />

          <p className="text-xs text-secondary-text">
            Optional JPEG, PNG or WebP, up to 2 MiB.{" "}
            {image ? `Selected: ${image.name}` : ""}
          </p>

          {imageError && <p className="text-sm text-red-600">{imageError}</p>}
        </div>

        <Button variation="primary" type="submit" disabled={locked}>
          {isPending ? "Saving..." : "Save Product"}
        </Button>

        {stockInitializationFailure && (
          <div className="space-y-3" role="alert">
            <ErrorMessage error={stockInitializationFailure.message} />
            <Button
              variation="secondary"
              type="button"
              disabled={isRetryingStockInitialization}
              onClick={handleRetryStockInitialization}
            >
              {isRetryingStockInitialization
                ? "Retrying..."
                : "Retry stock initialization"}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
}
