import { fetchLeaderboard } from "@/lib/api/leaderboard";
import { useQuery } from "@tanstack/react-query";

export const useLeaderBoard = () => {
  const query = useQuery({
    queryKey: ["leaderboard-preview"],
    queryFn: fetchLeaderboard,
    refetchInterval: 10000, // Refetch every 10 seconds
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
