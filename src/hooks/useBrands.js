import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axios";

export function useBrands() {
  const queryClient = useQueryClient();

  // Fetch all brands
  const { data, isLoading, error } = useQuery({
    queryKey: ["brands"],
    queryFn: async () => {
      const res = await api.get("/brands");
      return res.data;
    },
  });

  // Create brand
  const createMutation = useMutation({
    mutationFn: async (formData) => {
      return await api.post("/brands", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => queryClient.invalidateQueries(["brands"]),
  });

  // Update brand
  const updateMutation = useMutation({
    mutationFn: async ({ id, formData }) => {
      return await api.post(`/brands/${id}?_method=PUT`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => queryClient.invalidateQueries(["brands"]),
  });

  // Delete brand
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await api.delete(`/brands/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries(["brands"]),
  });

  return {
    data: data || [],
    isLoading,
    error,
    createBrand: createMutation.mutateAsync,
    updateBrand: updateMutation.mutateAsync,
    deleteBrand: deleteMutation.mutateAsync,
  };
}
