import { RiLoader2Fill } from "react-icons/ri";
import { BiChevronDown } from "react-icons/bi";
import { useUpdateStatus } from "../features/orders/hooks/useUpdateStatus";
import toast from "react-hot-toast";
import Menus from "./Menus";
import type { OrderStatus } from "../features/orders/types";
import {
  allowedTransitions,
  statusDotStyles,
  statuses,
  statusStyles,
} from "../features/orders/constants/order-statuses";

export default function OrderStatusSelect({
  orderId,
  status,
  onStatusUpdated,
}: {
  orderId: string;
  status: OrderStatus;
  onStatusUpdated: (status: OrderStatus) => void;
}) {
  const { mutateAsync: updateStatus, isPending } = useUpdateStatus();

  const availableStatuses = allowedTransitions[status];

  const currentLabel =
    statuses.find((item) => item.value === status)?.label ?? status;

  async function handleStatusChange(nextStatus: OrderStatus) {
    if (isPending || !allowedTransitions[status].includes(nextStatus)) {
      return;
    }

    try {
      await updateStatus({
        id: String(orderId),
        status: nextStatus,
      });

      onStatusUpdated(nextStatus);

      toast.success("Order status updated successfully.");
    } catch {
      toast.error("Unable to update order status. Please try again.");
    }
  }

  return (
    <div className="space-y-1">
      <Menus>
        <Menus.Menu>
          {availableStatuses.length > 0 ? (
            <Menus.Toggle
              id={orderId}
              disabled={isPending}
              className={`flex w-fit min-w-32 items-center justify-between gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset transition-opacity ${
                statusStyles[status]
              } ${
                isPending ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              }`}
            >
              <span className="flex items-center gap-2">
                {isPending ? (
                  <RiLoader2Fill size={14} className="animate-spin" />
                ) : (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${statusDotStyles[status]}`}
                  />
                )}

                {currentLabel}
              </span>

              <BiChevronDown size={14} />
            </Menus.Toggle>
          ) : (
            <span
              className={`flex w-fit min-w-32 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset ${statusStyles[status]}`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${statusDotStyles[status]}`}
              />

              {currentLabel}
            </span>
          )}
        </Menus.Menu>

        {availableStatuses.length > 0 && (
          <Menus.List id={orderId}>
            <li>
              <p className="px-3 py-2 text-xs text-secondary-text">
                Change status to
              </p>
            </li>

            {availableStatuses.map((value) => {
              const option = statuses.find((item) => item.value === value);

              if (!option) return null;

              return (
                <Menus.Button
                  key={value}
                  onClick={() => handleStatusChange(value)}
                  icon={
                    <span
                      className={`h-2 w-2 rounded-full ${statusDotStyles[value]}`}
                    />
                  }
                >
                  {option.label}
                </Menus.Button>
              );
            })}
          </Menus.List>
        )}
      </Menus>
    </div>
  );
}
