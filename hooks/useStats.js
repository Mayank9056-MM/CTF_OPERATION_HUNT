import { fetchUserStats } from "@/lib/api/stats";
import { useQuery } from "@tanstack/react-query";

export const useStats = ({ enabled = true } = {}) => {
  const query = useQuery({
    queryKey: ["user-stats"],
    queryFn: fetchUserStats,
    enabled,
    refetchInterval: enabled ? 30000 : false,
    retry: (failureCount, error) => {
      if (error?.status === 401 || error?.status === 403) return false;
      return failureCount < 2;
    },
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
