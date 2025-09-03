import { ApiError } from "@/types/api";

/**
 * Handles API errors and extracts meaningful error messages
 */
export const handleApiError = (error: any): string => {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  
  if (error?.response?.data?.errors) {
    const errors = error.response.data.errors;
    const firstField = Object.keys(errors)[0];
    return errors[firstField]?.[0] || "Validation error occurred";
  }
  
  if (error?.message) {
    return error.message;
  }
  
  return "An unexpected error occurred";
};

/**
 * Creates optimistic update for lists
 */
export const createOptimisticUpdate = <T extends { id: string }>(
  items: T[],
  id: string,
  updates: Partial<T>
): T[] => {
  return items.map((item) =>
    item.id === id ? { ...item, ...updates } : item
  );
};

/**
 * Creates optimistic delete for lists
 */
export const createOptimisticDelete = <T extends { id: string }>(
  items: T[],
  id: string
): T[] => {
  return items.filter((item) => item.id !== id);
};

/**
 * Creates optimistic delete for lists with _id field
 */
export const createOptimisticDeleteById = <T extends { _id: string }>(
  items: T[],
  id: string
): T[] => {
  return items.filter((item) => item._id !== id);
};

/**
 * Creates optimistic add for lists
 */
export const createOptimisticAdd = <T extends { id: string }>(
  items: T[],
  newItem: T
): T[] => {
  return [newItem, ...items];
};

/**
 * Debounce function for search inputs
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Generate slug from text
 */
export const generateSlug = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // Remove special characters
    .replace(/\s+/g, "-") // Replace spaces with hyphens
    .replace(/-+/g, "-") // Replace multiple hyphens with single hyphen
    .replace(/^-|-$/g, ""); // Remove leading/trailing hyphens
};
