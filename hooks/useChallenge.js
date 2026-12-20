import { fetchChallenges } from "@/lib/api/challenge";
import { useQuery } from "@tanstack/react-query";

export const useChallenge = ({ enabled = true } = {}) => {
  const query = useQuery({
    queryKey: ["challenges"],
    queryFn: fetchChallenges,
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
