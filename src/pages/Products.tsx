import CategoryFilter from "../components/CategoryFilter";
import CreateProduct from "../components/CreateProduct";
import Heading from "../components/Heading";
import ProductsTable from "../components/ProductsTable";

const Products = () => {
  return (
    <div className="flex flex-col gap-8 h-full relative">
      <Heading as="h2">Products</Heading>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <CategoryFilter />
        <CreateProduct />
      </div>

      <ProductsTable />
    </div>
  );
};

export default Products;
