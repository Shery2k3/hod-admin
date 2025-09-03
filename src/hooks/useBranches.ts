
import { createBranch, deleteBranch, fetchBranches, updateBranch } from "@/services/branches";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useBranches = () => {
  return useQuery({
    queryKey: ["branches"],
    queryFn: fetchBranches,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
};

export const useCreateBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBranch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["branches"] });
    },
  });
};

export const useUpdateBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBranch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["branches"] });
    },
  });
};

export const useDeleteBranch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBranch,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["branches"] });
    },
  });
};