"use client";

import { useEffect } from "react";

import { logoutAction } from "../actions/auth-action";

export function ClearInactiveSession() {
  useEffect(() => {
    void logoutAction().catch(() => {});
  }, []);

  return null;
}
