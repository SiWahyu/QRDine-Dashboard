import { useQuery } from "@tanstack/react-query";
import { useCurrentUser } from "@/providers/UserProvider";
import { getOrders } from "../services/order-client.service";

export const useOrders = () => {
  const user = useCurrentUser();
  const restaurantId = user.restaurant_id;

  return useQuery({
    queryKey: ["orders", restaurantId],
    queryFn: getOrders,
    enabled: restaurantId != null,
  });
};
