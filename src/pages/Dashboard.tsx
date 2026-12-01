import { Link } from "react-router";

import { useProducts } from "../features/products/hooks/useProducts";
import { useOrders } from "../features/orders/hooks/useOrders";
import Heading from "../components/Heading";
import Loader from "../components/Loader";

const Dashboard = () => {
  const {
    data: productsData,
    isPending: isProductsPending,
    isError: isProductsError,
  } = useProducts();

  const {
    data: ordersData,
    isPending: isOrdersPending,
    isError: isOrdersError,
  } = useOrders();

  const summaryItems = [
    {
      label: "Catalog products",
      count: productsData?.meta?.total,
      href: "/products",
      isPending: isProductsPending,
      isError: isProductsError,
    },
    {
      label: "Orders",
      count: ordersData?.meta?.total,
      href: "/orders",
      isPending: isOrdersPending,
      isError: isOrdersError,
    },
  ];

  return (
    <div className="space-y-6">
      <Heading as="h2">Dashboard</Heading>

      <div className="grid gap-4 md:grid-cols-2">
        {summaryItems.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-border bg-surface p-6 shadow-sm"
          >
            <h2 className="font-semibold">
              <Link to={item.href}>{item.label}</Link>
            </h2>

            {item.isPending ? (
              <div className="mt-3">
                <Loader />
              </div>
            ) : item.isError ? (
              <p role="alert" className="mt-3 text-red-600">
                Unable to load {item.label.toLowerCase()}.
              </p>
            ) : (
              <p className="mt-3 text-3xl text-primary-600">
                {item.count ?? "Unavailable"}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
