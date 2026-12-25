"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  RESTAURANT_INACTIVE_MESSAGE,
  SUBSCRIPTION_EXPIRED_MESSAGE,
} from "@/lib/api-error";
import { getEcho } from "@/lib/echo";
import { useCurrentUser } from "@/providers/UserProvider";

export function OrderEventListener() {
  const queryClient = useQueryClient();
  const user = useCurrentUser();
  const restaurantId = user.restaurant_id;
  const [realtimeError, setRealtimeError] = useState(false);

  useEffect(() => {
    if (restaurantId == null) return;

    const echo = getEcho();
    if (!echo) return;

    const channelName = `restaurant.${restaurantId}.orders`;
    const queryKey = ["orders", restaurantId];
    const channel = echo.private(channelName);

    const invalidateOrders = () => {
      queryClient.invalidateQueries({
        queryKey,
      });
    };

    channel.subscribed(() => {
      setRealtimeError(false);
    });

    channel.error((error?: { error?: string; message?: string }) => {
      if (
        error?.error === RESTAURANT_INACTIVE_MESSAGE ||
        error?.message === RESTAURANT_INACTIVE_MESSAGE ||
        error?.error === SUBSCRIPTION_EXPIRED_MESSAGE ||
        error?.message === SUBSCRIPTION_EXPIRED_MESSAGE
      ) {
        return;
      }

      setRealtimeError(true);
    });

    channel.listen(".order.created", invalidateOrders);
    channel.listen(".order.updated", invalidateOrders);
    channel.listen(".order-paid", invalidateOrders);

    return () => {
      echo.leave(channelName);
      queryClient.removeQueries({
        queryKey,
      });
    };
  }, [queryClient, restaurantId]);

  if (!realtimeError) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-4 py-2 text-sm text-destructive">
      <span>Realtime tidak tersambung</span>
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => window.location.reload()}
      >
        <RefreshCw />
        Muat ulang
      </Button>
    </div>
  );
}

export default OrderEventListener;
