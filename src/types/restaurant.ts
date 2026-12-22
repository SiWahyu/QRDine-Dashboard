export interface RestaurantType {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
  tax_percentage: number;
  service_charge: number;
  phone: string | null;
  address: string | null;
  is_active: boolean;
  timezone: string;
}

export interface RestaurantResponse {
  message?: string;
  data: RestaurantType;
}

export type RestaurantGetResponse = RestaurantResponse | RestaurantType;
