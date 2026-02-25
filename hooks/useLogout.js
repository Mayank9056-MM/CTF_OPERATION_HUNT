import { logout } from "@/lib/api/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
      localStorage.removeItem("mission-briefing-seen");
      localStorage.removeItem("op-hunt:viewed-stories");
      localStorage.removeItem("op-hunt:ending-seen");
      router.replace("/login");
      router.refresh();
    },
  });
};
