import { useQuery } from "@tanstack/react-query";
import { CategoriesService } from "../services/categoriesService";

export function useCategories(queryKey = ["categories"]) {
  return useQuery({
    queryKey,
    queryFn: async () => {
      const data = await CategoriesService.getAll();
      return data || []; // always return an array
    },
    staleTime: 1000 * 60 * 5, // 5 minutes cache
    retry: 1,
  });
}