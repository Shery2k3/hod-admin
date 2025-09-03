import {
  createCategory,
  createMenuItem,
  deleteMenuItem,
  editMenuItem,
  fetchMenu,
} from "@/services/menu";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
  });
};

export const useMenu = (cityId: string | undefined) => {
  return useQuery({
    queryKey: ["menu", cityId],
    queryFn: () => fetchMenu(cityId),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    enabled: !!cityId, 
  });
};

export const useCreateMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMenuItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
  });
};

export const useEditMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: editMenuItem,
    onSuccess: () => {
      // Refresh menu after update
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
  });
};

export const useDeleteMenuItem = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      categoryId,
      itemId,
    }: {
      categoryId: string;
      itemId: string;
    }) => deleteMenuItem(categoryId, itemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    },
  });
};
