import type { Order, OrderStatus } from "../features/orders/types";
import { formatDate } from "../utils/helpers";

import Heading from "./Heading";
import Button from "./Button";

import { useOrder } from "../features/orders/hooks/useOrder";
import OrderStatusSelect from "./OrderStatusSelect";

export default function OrderDetailsModal({
  orderId,
  status,
  onStatusUpdated,
}: {
  orderId: string;
  status: OrderStatus;
  onStatusUpdated: (status: OrderStatus) => void;
}) {
  const { data, isPending, isError, refetch, isFetching } = useOrder(
    String(orderId),
  );
  const order: Order | undefined = data;

  return (
    <div className="space-y-4">
      <Heading as="h3">Order #{orderId}</Heading>

      {isPending ? (
        <p role="status" className="py-8 text-secondary-text">
          Loading order details...
        </p>
      ) : isError || !order ? (
        <div className="flex flex-col gap-4" role="alert">
          <p>Unable to load order. Please retry.</p>

          <Button
            variation="secondary"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Retrying..." : "Retry"}
          </Button>
        </div>
      ) : (
        <>
          {/* Order Summary */}
          <div className="rounded-lg border border-border bg-surface p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-secondary-text">Order ID</span>
                <span className="font-semibold">#{order.id}</span>
              </div>

              <OrderStatusSelect
                key={`${order.id}-${status}`}
                orderId={order.id}
                status={status}
                onStatusUpdated={onStatusUpdated}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-secondary-text mb-1">Customer</p>
                <p className="font-medium">User #{order.user_id}</p>
              </div>

              <div className="border-l border-border pl-4">
                <p className="text-sm text-secondary-text mb-1">Created At</p>
                <p className="text-sm font-medium">
                  {order.created_at
                    ? formatDate(order.created_at)
                    : "Date unavailable"}
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-3 flex items-center justify-between">
              <span className="font-medium">Total Amount</span>
              <span className="text-xl font-bold text-primary">
                ${Number(order.total_amount).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Order Items */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Heading as="h4">Order Items</Heading>

              <span className="text-sm text-secondary-text">
                {order.items?.length} items
              </span>
            </div>

            <ul className="divide-y divide-border rounded-lg border border-border">
              {order.items?.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 p-3"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-sm">
                      Product #{item.product_id}
                    </p>

                    <p className="text-xs text-secondary-text mt-1">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-semibold text-sm">
                      ${(Number(item.unit_price) * item.quantity).toFixed(2)}
                    </p>

                    <p className="text-xs text-secondary-text">
                      ${Number(item.unit_price).toFixed(2)} / unit
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
