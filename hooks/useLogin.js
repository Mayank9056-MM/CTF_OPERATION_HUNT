"use client";

import { useMutation } from "@tanstack/react-query";
import { loginUser } from "@/lib/api/auth";
import { useRouter } from "next/navigation";

export const useLogin = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      router.push("/dashboard"); // redirect after login
      router.refresh();
    },
  });
};
