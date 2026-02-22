import { fetchChallenges } from "@/lib/api/challenge";
import { useQuery } from "@tanstack/react-query";

export const useChallenge = () => {
  const query = useQuery({
      queryKey: ['challenges'],
      queryFn: fetchChallenges,
      refetchInterval: 30000, // Refetch every 30 seconds
    });

  

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
