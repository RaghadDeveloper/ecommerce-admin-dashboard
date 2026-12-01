import Heading from "../components/Heading";
import OrdersTable from "../components/OrdersTable";

const Orders = () => {
  return (
    <div className="flex flex-col gap-8 h-full relative">
      <Heading as="h2">Orders</Heading>

      <OrdersTable />
    </div>
  );
};

export default Orders;
