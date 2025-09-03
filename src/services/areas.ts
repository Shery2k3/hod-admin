import api from "@/lib/api";
import { toast } from "sonner";

export const fetchAreas = async (cityId: string | undefined) => {
  const response = await api.get(`/v2/city/areas/${cityId}`);
  return response.data;
};

export const createArea = async (payload: any) => {
  try {
    const response = await api.post("/delivery/create", payload);
    toast.success("Area created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create area");
    throw error;
  }
};

export const updateArea = async (payload: any) => {
  try {
    const response = await api.put(`/delivery/update/${payload.areaId}`, {
      branch: payload.branch,
      charges: payload.charges,
      value: payload.value,
    });
    toast.success("Area updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update area");
    throw error;
  }
};

export const deleteArea = async (areaId: string) => {
  const response = await api.delete(`/delivery/delete/${areaId}`);
  return response.data;
};

export const createSubArea = async (payload: any) => {
  try {
    const response = await api.post(
      `/delivery/create/${payload.areaId}/child`,
      payload
    );
    toast.success("Sub-area created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create sub-area");
    throw error;
  }
};

export const updateSubArea = async (payload: any) => {
  try {
    const response = await api.put(
      `/delivery/update/${payload.areaId}/child/${payload.subAreaId}`,
      {
        branch: payload.branch,
        charges: payload.charges,
        value: payload.value,
      }
    );
    toast.success("Sub-area updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update sub-area");
    throw error;
  }
};

export const deleteSubArea = async (payload: any) => {
  const response = await api.delete(
    `/delivery/delete/${payload.areaId}/child/${payload.subAreaId}`
  );
  return response.data;
};
