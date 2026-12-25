import type { PaymentMethod } from "./order";

export interface SalesReportSummary {
  orders_count: number;
  total_sales: number;
  average_order_value: number;
}

export interface SalesReportDay {
  date: string;
  orders_count: number;
  total: number;
}

export interface SalesReportPaymentMethod {
  payment_method: PaymentMethod;
  orders_count: number;
  total: number;
}

export interface SalesReportTopMenu {
  menu_id: number;
  name: string;
  quantity: number;
  revenue: number;
}

export interface SalesReportType {
  summary: SalesReportSummary;
  by_day: SalesReportDay[];
  by_payment_method: SalesReportPaymentMethod[];
  top_menus: SalesReportTopMenu[];
}

export interface SalesReportResponse {
  data: SalesReportType;
}
