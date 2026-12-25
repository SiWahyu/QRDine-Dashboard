"use client";

import {
  isRestaurantInactive,
  isSubscriptionExpired,
  RESTAURANT_INACTIVE_DESCRIPTION,
  RESTAURANT_INACTIVE_MESSAGE,
  SUBSCRIPTION_EXPIRED_MESSAGE,
} from "@/lib/api-error";
import { useOrders } from "../hooks/useOrders";

import { OrderBoardContent } from "./OrderBoardContent";
import { OrderBoardError } from "./OrderBoardError";
import { OrderBoardSkeleton } from "./OrderBoardSkeleton";
import OrderEventListener from "./OrderEventListener";

export default function OrderBoard() {
  const { data, isLoading, isError, error, refetch } = useOrders();

  if (isLoading) {
    return <OrderBoardSkeleton />;
  }

  if (isError) {
    const message = isRestaurantInactive(error)
      ? `${RESTAURANT_INACTIVE_MESSAGE}. ${RESTAURANT_INACTIVE_DESCRIPTION}`
      : isSubscriptionExpired(error)
        ? SUBSCRIPTION_EXPIRED_MESSAGE
        : "Failed to load orders.";

    return <OrderBoardError message={message} onRetry={() => refetch()} />;
  }

  if (!data) {
    return null;
  }

  return (
    <>
      <OrderEventListener />
      <OrderBoardContent data={data} />
    </>
  );
}
