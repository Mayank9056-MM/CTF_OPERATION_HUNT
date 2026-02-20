import { fetchUserStats } from "@/lib/api/stats";
import { useQuery } from "@tanstack/react-query";

export const useStats = () => {
  const query = useQuery({
    queryKey: ["user-stats"],
    queryFn: fetchUserStats,
    refetchInterval: 30000,
  });

  return {
    user: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
