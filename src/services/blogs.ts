import api from "@/lib/api";
import { toast } from "sonner";

export const fetchBlogs = async () => {
  const response = await api.get("/blog/blogs");
  return response.data;
};

export const createBlog = async (payload: FormData) => {
  try {
    const response = await api.post("/blog/create", payload, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Blog created successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to create blog");
    throw error;
  }
};

export const updateBlog = async (payload: FormData) => {
  try {
    // Extract the ID from FormData for the URL
    const blogId = payload.get("_id") as string;
    
    // Create a new FormData without the _id for the request body
    const updateData = new FormData();
    updateData.append("title", payload.get("title") as string);
    updateData.append("content", payload.get("content") as string);
    
    // Only append image if it exists and is not empty
    const image = payload.get("image");
    if (image) {
      updateData.append("image", image);
    }

    const response = await api.put(`/blog/edit/${blogId}`, updateData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Blog updated successfully");
    return response.data;
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to update blog");
    throw error;
  }
};

export const deleteBlog = async (blogId: string) => {
  const response = await api.delete(`/blog/delete/${blogId}`);
  return response.data;
};
