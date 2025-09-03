import api from "@/lib/api";
import { toast } from "sonner";

export const fetchBanners = async () => {
  const response = await api.get("/banners");
  return response.data;
};

export const createBanner = async (payload: FormData) => {
  try {
    const response = await api.post("/banner/create", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Banner created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create banner");
    throw error;
  }
};

export const updateBanner = async (payload: FormData) => {
  try {
    // Extract the ID from FormData for the URL
    const bannerId = payload.get("_id") as string;

    // Create a new FormData without the _id for the request body
    const updateData = new FormData();
    updateData.append("title", payload.get("title") as string);
    
    // Only append image if it exists and is not empty
    const image = payload.get("image");
    if (image) {
      updateData.append("image", image);
    }

    const response = await api.put(`/banner/edit/${bannerId}`, updateData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Banner updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update banner");
    throw error;
  }
};

export const deleteBanner = async (bannerId: string) => {
  const response = await api.delete(`/banner/delete/${bannerId}`);
  return response.data;
};
