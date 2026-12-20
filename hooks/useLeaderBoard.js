import { fetchLeaderboard } from "@/lib/api/leaderboard";
import { useQuery } from "@tanstack/react-query";

export const useLeaderBoard = ({ enabled = true } = {}) => {
  const query = useQuery({
    queryKey: ["leaderboard-preview"],
    queryFn: fetchLeaderboard,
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
