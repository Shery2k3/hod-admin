import { fetchOrders } from "@/services/orders";
import { useQuery } from "@tanstack/react-query";

export const useOrders = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
};
