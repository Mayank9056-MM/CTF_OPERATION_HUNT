import { submitFlag } from "@/lib/api/submit";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useSubmit = (onSuccessCallback) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitFlag,
    onSuccess: (data) => {
      const earned = data.points ?? 0;
      toast.success(
        data.penalty > 0
          ? `Correct! +${earned} points (${data.penalty} hint penalty applied)`
          : `Correct! +${earned} points`,
      );

      queryClient.invalidateQueries({ queryKey: ["user-stats"] });
      queryClient.invalidateQueries({ queryKey: ["leaderboard-preview"] });
      queryClient.invalidateQueries({ queryKey: ["challenges"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });

      if (onSuccessCallback) {
        onSuccessCallback(data);
      }
    },
    onError: (error) => {
      toast.error(error?.message || "Incorrect flag. Please try again.");
    },
  });
};
