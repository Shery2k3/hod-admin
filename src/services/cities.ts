import api from "@/lib/api";
import { toast } from "sonner";
import { CreateCityPayload, EditCityPayload } from "@/types/api";

export const fetchCities = async () => {
  const response = await api.get("/v2/city/all");
  return response.data;
};

export const createCity = async (payload: CreateCityPayload) => {
  try {
    const response = await api.post("/v2/city/create", payload);
    toast.success("City created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create city");
    throw error;
  }
};

export const editCity = async (payload: EditCityPayload) => {
  try {
    const response = await api.put(`/v2/city/edit/${payload.cityId}`, {
      name: payload.name,
      code: payload.code,
    });
    toast.success("City updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update city");
    throw error;
  }
};

export const deleteCity = async (cityId: string) => {
  const response = await api.delete(`/v2/city/delete/${cityId}`);
  return response.data;
};
