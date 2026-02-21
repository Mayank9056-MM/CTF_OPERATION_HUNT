import { submitFlag } from "@/lib/api/submit";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const useSubmit = (onSuccessCallback) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: submitFlag,

    onSuccess: (data) => {
      if (data.success) {
        toast.success(`Correct! +${data.points} points`);

        // 🔥 Invalidate queries
        queryClient.invalidateQueries({ queryKey: ["user-stats"] });
        queryClient.invalidateQueries({ queryKey: ["leaderboard-preview"] });
        queryClient.invalidateQueries({ queryKey: ["challenges"] });

        // Call optional callback (for modal close, etc.)
        if (onSuccessCallback) {
          onSuccessCallback();
        }
      } else {
        console.log(data, "error while submitting flag in useSubmit");
        toast.error(data.message);
      }
    },

    onError: (error) => {
      console.log(error, "While submitting flag in useSubmit");
      toast.error("Something went wrong");
    },
  });
};
