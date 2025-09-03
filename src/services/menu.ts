import api from "@/lib/api";
import { toast } from "sonner";

interface CreateCategoryPayload {
  city: string;
  category: string;
}

interface CreateMenuItemPayload {
  city: string;
  category: string;
  title: string;
  description?: string;
  image: File;
  discount_percentage?: number;
  price: number;
}

interface EditMenuItemPayload {
  categoryId: string;
  itemId: string;
  title?: string;
  description?: string;
  image?: File; 
  discount_percentage?: number;
  price?: number;
}

export const createCategory = async (payload: CreateCategoryPayload) => {
  try {
    const response = await api.post("/menu/createcategory", payload);
    toast.success("Category created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create category");
    throw error;
  }
};

export const fetchMenu = async (cityId: string | undefined) => {
  const response = await api.get(`/v2/menu/categories/${cityId}`);
  return response.data;
};``

export const createMenuItem = async (payload: CreateMenuItemPayload) => {
  try {
    const formData = new FormData();
    formData.append("cityId", payload.city);
    formData.append("category", payload.category);
    formData.append("title", payload.title);
    if (payload.description) formData.append("description", payload.description);
    formData.append("image", payload.image);
    if (payload.discount_percentage !== undefined)
      formData.append("discount_percentage", String(payload.discount_percentage));
    formData.append("price", String(payload.price));

    const response = await api.post("/menu/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    toast.success("Menu item created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create menu item");
    throw error;
  }
};

export const editMenuItem = async (payload: EditMenuItemPayload) => {
  try {
    const formData = new FormData();
    if (payload.title) formData.append("title", payload.title);
    if (payload.description) formData.append("description", payload.description);
    if (payload.image) formData.append("image", payload.image);
    if (payload.discount_percentage !== undefined)
      formData.append("discount_percentage", String(payload.discount_percentage));
    if (payload.price) formData.append("price", String(payload.price));

    const response = await api.put(
      `/menu/edit/${payload.categoryId}/${payload.itemId}`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    toast.success("Menu item updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update menu item");
    throw error;
  }
};

export const deleteMenuItem = async (categoryId: string, itemId: string) => {
  const response = await api.delete(`/menu/delete/${categoryId}/${itemId}`);
  return response.data;
};
