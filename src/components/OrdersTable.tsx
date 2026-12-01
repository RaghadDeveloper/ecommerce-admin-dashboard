import { useState } from "react";
import Table from "./Table";
import Modal from "./Modal";
import { useOrders } from "../features/orders/hooks/useOrders";
import Loader from "./Loader";
import Empty from "./Empty";
import Pagination from "./Pagination";
import type { Order, OrderStatus } from "../features/orders/types";
import { formatDate } from "../utils/helpers";
import OrderDetailsModal from "./OrderDetailsModal";
import OrderStatusSelect from "./OrderStatusSelect";

const OrdersTable = () => {
  const { data: { data: orders, meta } = { data: [], meta: {} }, isPending } =
    useOrders();

  const [statusOverrides, setStatusOverrides] = useState<
    Record<number, OrderStatus>
  >({});

  function handleStatusUpdated(orderId: string, status: OrderStatus) {
    setStatusOverrides((current) => ({
      ...current,
      [orderId]: status,
    }));
  }

  if (isPending) return <Loader />;

  if (!orders?.length) return <Empty resource="orders" />;

  return (
    <Table columns="grid grid-cols-[1fr_1fr_0.7fr_1fr_10rem_1fr]">
      <Table.Header
        titles={["Order ID", "Customer", "Items", "Total", "Status", "Date"]}
      />

      <Table.Body>
        {orders.map((order: Order) => {
          const currentStatus =
            statusOverrides[Number(order.id)] ?? order.status;

          return (
            <Modal key={order.id}>
              <Table.Row>
                <Modal.Open opens="order-details">
                  <button
                    className="mx-3 text-left font-medium text-primary-700 underline"
                    aria-label={`View order ${order.id}`}
                  >
                    #{order.id}
                  </button>
                </Modal.Open>

                <span className="mx-3">#{order.user_id}</span>

                <span className="mx-3">{order.items.length}</span>

                <span className="mx-3">
                  $ {Number(order.total_amount).toFixed(2)}
                </span>

                <div className="mx-3">
                  <OrderStatusSelect
                    orderId={order.id}
                    status={currentStatus}
                    onStatusUpdated={(status) =>
                      handleStatusUpdated(order.id, status)
                    }
                  />
                </div>

                <span className="mx-3">{formatDate(order.created_at!)}</span>
              </Table.Row>

              <Modal.Window name="order-details">
                <OrderDetailsModal
                  orderId={order.id}
                  status={currentStatus}
                  onStatusUpdated={(status) =>
                    handleStatusUpdated(order.id, status)
                  }
                />
              </Modal.Window>
            </Modal>
          );
        })}
      </Table.Body>

      <Table.Footer>
        <Pagination count={meta?.total || 0} />
      </Table.Footer>
    </Table>
  );
};

export default OrdersTable;
