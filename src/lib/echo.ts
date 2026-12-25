"use client";

import Echo from "laravel-echo";
import Pusher, { type ChannelAuthorizationHandler } from "pusher-js";

import {
  isRestaurantInactiveResponse,
  isSubscriptionExpiredResponse,
  RESTAURANT_INACTIVE_MESSAGE,
  SUBSCRIPTION_EXPIRED_MESSAGE,
} from "@/lib/api-error";
import { redirectToRestaurantInactive } from "@/lib/restaurant-inactive";
import { redirectToSubscriptionExpired } from "@/lib/subscription-expired";

declare global {
  interface Window {
    Pusher: typeof Pusher;
  }
}

let echoInstance: Echo<"pusher"> | null = null;

const authorizeChannel: ChannelAuthorizationHandler = (params, callback) => {
  const body = new URLSearchParams({
    socket_id: params.socketId,
    channel_name: params.channelName,
  });

  fetch("/api/broadcasting/auth", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  })
    .then(async (res) => {
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (isRestaurantInactiveResponse(res.status, data)) {
          callback(new Error(RESTAURANT_INACTIVE_MESSAGE), null);
          void redirectToRestaurantInactive();
          return;
        }

        if (isSubscriptionExpiredResponse(res.status, data)) {
          callback(new Error(SUBSCRIPTION_EXPIRED_MESSAGE), null);
          void redirectToSubscriptionExpired();
          return;
        }

        callback(
          new Error(data?.message ?? "Unable to authorize channel"),
          null,
        );
        return;
      }

      callback(null, data);
    })
    .catch((error: unknown) => {
      callback(
        error instanceof Error
          ? error
          : new Error("Unable to authorize channel"),
        null,
      );
    });
};

export function getEcho(): Echo<"pusher"> | null {
  if (typeof window === "undefined") return null;

  if (!echoInstance) {
    window.Pusher = Pusher;

    echoInstance = new Echo({
      broadcaster: "pusher",
      key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY!,
      cluster: process.env.NEXT_PUBLIC_PUSHER_APP_CLUSTER!,
      forceTLS: true,
      authEndpoint: "/api/broadcasting/auth",
      channelAuthorization: {
        customHandler: authorizeChannel,
      },
    });
  }

  return echoInstance;
}

export function leaveAllChannels() {
  echoInstance?.leaveAllChannels();
}
