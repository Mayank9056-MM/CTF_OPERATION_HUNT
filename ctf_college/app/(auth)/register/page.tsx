"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  console.log("hii")

  const registerMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/register", {
        method: "POST",
        body: JSON.stringify({ name, email }),
      });
      return res.json();
    },
    onSuccess: (data) => {
      if (data.error) return alert(data.error);

      localStorage.setItem("userId", data.userId);
      localStorage.setItem("name", name);
      localStorage.setItem("email", email);

      alert("Registered successfully!");
      router.push("/game");
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <Card className="w-100">
        <CardHeader>
          <CardTitle>CTF Registration</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Input
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Button
            className="w-full"
            onClick={() => registerMutation.mutate()}
          >
            Register
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => router.push("/login")}
          >
            Already registered? Login
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
