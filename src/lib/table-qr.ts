export function getCustomerAppBaseUrl() {
  return (process.env.NEXT_PUBLIC_CUSTOMER_APP_URL ?? "").trim().replace(/\/+$/, "");
}

export function getTableQrUrl(token: string) {
  const baseUrl = getCustomerAppBaseUrl();

  if (!baseUrl || !token) return "";

  return `${baseUrl}/table/${encodeURIComponent(token)}`;
}
