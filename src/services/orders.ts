import api from "@/lib/api";

export const fetchOrders = async () => {
  const response = await api.get("/checkout/forms");
  return response.data;
};
