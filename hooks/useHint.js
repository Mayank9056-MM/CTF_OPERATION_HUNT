import { useHintRequest } from "@/lib/api/use-hint";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useHint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: useHintRequest,
    onSuccess: (data) => {
      if (data.success) {
        queryClient.invalidateQueries({ queryKey: ["challenges"] });
        queryClient.invalidateQueries({ queryKey: ["leaderboard-preview"] });
        queryClient.invalidateQueries({ queryKey: ["user-stats"] });
        queryClient.invalidateQueries({ queryKey: ["dashboard"] });
        queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      }
    },
  });
};
