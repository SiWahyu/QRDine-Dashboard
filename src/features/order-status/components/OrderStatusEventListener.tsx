"use client";

import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { getEcho } from "@/lib/echo";

export function OrderStatusEventListener() {
  const queryClient = useQueryClient();

  useEffect(() => {
    const echo = getEcho();

    if (!echo) {
      return;
    }

    const channel = echo.channel("orders");

    channel.listen(".order.created", () => {
      queryClient.invalidateQueries({
        queryKey: ["orders-status"],
      });
    });

    channel.listen(".order.updated", () => {
      queryClient.invalidateQueries({
        queryKey: ["orders-status"],
      });
    });

    return () => {
      echo.leave("orders");
    };
  }, [queryClient]);

  return null;
}

export default OrderStatusEventListener;
