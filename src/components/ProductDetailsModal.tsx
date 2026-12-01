import { useProduct } from "../features/products/hooks/useProduct";
import { formatDate } from "../utils/helpers";
import Button from "./Button";
import ErrorMessage from "./ErrorMessage";
import Heading from "./Heading";
import ProductImage from "./ProductImage";

const ProductDetailsModal = ({ productId }: { productId: string }) => {
  const {
    data: response,
    isPending,
    isError,
    refetch,
    isFetching,
  } = useProduct(String(productId));

  const product = response?.data?.data;

  return (
    <div className="flex flex-col gap-5">
      <div className="pr-10">
        <Heading as="h3">Product Details</Heading>
      </div>

      {isPending ? (
        <p role="status" className="py-8 text-secondary-text">
          Loading product details...
        </p>
      ) : isError ? (
        <div className="flex flex-col gap-4" role="alert">
          <ErrorMessage error="Unable to load product details. Please try again." />

          <Button
            variation="secondary"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Retrying..." : "Try again"}
          </Button>
        </div>
      ) : !product ? (
        <ErrorMessage error="Product details are unavailable." />
      ) : (
        <>
          <ProductImage
            key={product.image_url}
            src={product.image_url}
            name={product.name}
            variant="detail"
          />

          <Heading as="h4">{product.name}</Heading>

          <p className="whitespace-pre-wrap wrap-break-word text-secondary-text">
            {product.description || "No description provided."}
          </p>

          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-secondary-text">Product ID</dt>
              <dd className="mt-1 font-medium">#{product.id}</dd>
            </div>

            <div>
              <dt className="text-secondary-text">Price</dt>
              <dd className="mt-1 font-medium">$ {product.price}</dd>
            </div>

            <div>
              <dt className="text-secondary-text">Category</dt>
              <dd className="mt-1 font-medium">
                {product.category || "Not specified"}
              </dd>
            </div>

            <div>
              <dt className="text-secondary-text">Available quantity</dt>
              <dd className="mt-1 font-medium">{product.available_quantity}</dd>
            </div>

            <div>
              <dt className="text-secondary-text">Created</dt>
              <dd className="mt-1 wrap-break-word">
                {formatDate(product.created_at!) ?? "Not provided"}
              </dd>
            </div>

            <div>
              <dt className="text-secondary-text">Updated</dt>
              <dd className="mt-1 wrap-break-word">
                {formatDate(product.updated_at!) ?? "Not provided"}
              </dd>
            </div>
          </dl>
        </>
      )}
    </div>
  );
};

export default ProductDetailsModal;
