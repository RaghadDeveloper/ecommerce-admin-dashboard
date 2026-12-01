import { MdOutlineDeleteOutline } from "react-icons/md";
import Table from "./Table";
import Modal from "./Modal";
import { useProducts } from "../features/products/hooks/useProducts";
import DeleteProduct from "./DeleteProduct";
import ProductDetailsModal from "./ProductDetailsModal";
import type { Product } from "../features/products/types";
import Loader from "./Loader";
import Empty from "./Empty";
import Pagination from "./Pagination";
import ProductImage from "./ProductImage";

const ProductsTable = () => {
  const { data: { data: products, meta } = { data: [], meta: {} }, isPending } =
    useProducts();

  if (isPending) return <Loader />;

  if (!products?.length) return <Empty resource="products" />;

  return (
    <Table columns="grid grid-cols-[8rem_1fr_1fr_1fr_5rem]">
      <Table.Header titles={["Image", "Name", "Category", "Price", ""]} />
      <Table.Body>
        {products.map((product: Product) => (
          <Modal key={product.id}>
            <Table.Row>
              <Modal.Open opens="product-details">
                <button
                  type="button"
                  aria-label={`View details for ${product.name}`}
                  aria-haspopup="dialog"
                  className="mx-3 flex min-w-0 cursor-pointer items-center gap-3 rounded-md text-left hover:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                >
                  <ProductImage
                    key={product.image_url}
                    src={product.image_url}
                    name={product.name}
                  />
                </button>
              </Modal.Open>
              <Modal.Open opens="product-details">
                <button
                  type="button"
                  className="mx-3 text-left hover:text-primary-600 focus-visible:ring-2"
                  aria-label={`Open ${product.name}`}
                >
                  {product.name}
                </button>
              </Modal.Open>
              <p className="mx-3">{product.category || "-"}</p>
              <p className="mx-3">$ {product.price}</p>

              <Modal.Open opens="delete-product">
                <button
                  type="button"
                  aria-label={`Delete ${product.name}`}
                  className="text-2xl text-red-500 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer disabled:opacity-50"
                >
                  <MdOutlineDeleteOutline />
                </button>
              </Modal.Open>
            </Table.Row>

            <Modal.Window name="product-details">
              <ProductDetailsModal productId={product.id} />
            </Modal.Window>
            <Modal.Window name="delete-product">
              <DeleteProduct productId={String(product.id)} />
            </Modal.Window>
          </Modal>
        ))}
      </Table.Body>

      <Table.Footer>
        <Pagination count={meta?.total || 0} />
      </Table.Footer>
    </Table>
  );
};

export default ProductsTable;
