import Heading from "../components/Heading";
import OrdersTable from "../components/OrdersTable";

const Orders = () => {
  return (
    <div className="relative flex min-h-full flex-col gap-8">
      <Heading as="h2">Orders</Heading>

      <OrdersTable />
    </div>
  );
};

export default Orders;
