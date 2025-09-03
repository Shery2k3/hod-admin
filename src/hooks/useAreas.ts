import {
  createArea,
  createSubArea,
  deleteArea,
  deleteSubArea,
  fetchAreas,
  updateArea,
  updateSubArea,
} from "@/services/areas";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAreas = (cityId: string | undefined) => {
  return useQuery({
    queryKey: ["areas", cityId],
    queryFn: () => fetchAreas(cityId),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    enabled: !!cityId, // Only fetch when cityId is provided
  });
};

export const useCreateArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};

export const useUpdateArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};

export const useDeleteArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};

export const useCreateSubArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSubArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};

export const useUpdateSubArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSubArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};

export const useSubDeleteArea = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSubArea,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};
