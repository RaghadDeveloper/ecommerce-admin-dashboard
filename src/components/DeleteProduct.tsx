import Button from "./Button";
import { useDeleteProduct } from "../features/products/hooks/useDeleteProduct";

export default function DeleteProduct({
  onCloseModal,
  productId,
}: {
  onCloseModal?: () => void;
  productId: string;
}) {
  const { mutate: deleteProduct, isPending } = useDeleteProduct();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Delete Product</h2>
      <p>Remove this product from the catalog?</p>
      <div className="flex justify-end gap-3">
        <Button
          variation="secondary"
          disabled={isPending}
          onClick={onCloseModal}
        >
          Cancel
        </Button>
        <Button
          variation="danger"
          disabled={isPending}
          onClick={() =>
            deleteProduct(productId, {
              onSuccess: () => {
                onCloseModal?.();
              },
            })
          }
        >
          {isPending ? "Deleting…" : "Delete"}
        </Button>
      </div>
    </div>
  );
}
