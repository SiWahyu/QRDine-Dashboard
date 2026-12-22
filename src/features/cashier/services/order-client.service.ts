import { clientFetch } from "@/lib/client-fetch";
import { CashierResponse } from "@/types/cashier";

export const searchOrder = async (orderNumber: string) => {
  const res = await clientFetch<CashierResponse>(
    `/cashier/orders/${encodeURIComponent(orderNumber)}`,
  );

  return res.data;
};
