import api from "@/lib/api";
import { toast } from "sonner";

export const fetchBranches = async () => {
  const response = await api.get(`/branch/all`);
  return response.data;
};

export const createBranch = async (payload: any) => {
  try {
    const response = await api.post("/branch/create", payload);
    toast.success("Branch created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create branch");
    throw error;
  }
};

export const updateBranch = async (payload: any) => {
  try {
    const response = await api.put(`/branch/edit/${payload.branchName}`, {
      branch: payload.branch,
      city: payload.city,
      closingTime: payload.closingTime,
      openingTime: payload.openingTime,
      email: payload.email,
    });
    toast.success("Branch updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update branch");
    throw error;
  }
};

export const deleteBranch = async (branchId: string) => {
  const response = await api.delete(`/branch/delete/${branchId}`);
  return response.data;
};
