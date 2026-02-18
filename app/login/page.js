"use client";
export const dynamic = "force-dynamic";


import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Eye, EyeOff, Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { useLogin } from "@/hooks/useLogin";

// Login API function
async function loginUser(data) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    throw new Error(result.message || "Login failed");
  }

  return result;
}

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchText, setGlitchText] = useState("LOGIN");
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  // Show success message if coming from registration
  useEffect(() => {
    if (registered === "true") {
      setShowSuccessMessage(true);
      // Remove the query param
      router.replace("/login", { scroll: false });
      // Hide after 5 seconds
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
  }, [registered, router]);

  // Glitch effect
  useEffect(() => {
    const interval = setInterval(() => {
      const glitchChars = [
        "L",
        "O",
        "G",
        "I",
        "N",
        "1",
        "0",
        "6",
        "1",
        "N",
        "@",
        "#",
        "$",
      ];
      const randomGlitch = Array(5)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("LOGIN"), 100);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // Mouse tracking
  const handleMouseMove = (e) => {
    setMousePos({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    });
  };

  // Login mutation
  const { mutate: login, isPending, isError, error } = useLogin();

  // Validate field
  const validateField = (name, value) => {
    switch (name) {
      case "email":
        if (!value.trim()) return "Email is required";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) return "Invalid email address";
        return null;

      case "password":
        if (!value) return "Password is required";
        return null;

      default:
        return null;
    }
  };

  // Handle input change
  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    // Validate on change if field was touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  // Handle blur
  const handleBlur = (name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, formData[name]);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = Object.keys(formData).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {},
    );
    setTouched(allTouched);

    // Validate all fields
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);

    // Submit if no errors
    if (Object.keys(newErrors).length === 0) {
      login(formData);
    }
  };

  return (
    <div
      className="min-h-screen bg-slate-950 text-green-400 font-mono flex items-center justify-center p-4 overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Background effects */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500 via-transparent to-orange-500 animate-pulse" />
      </div>

      {/* Grid pattern */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* Mouse gradient */}
      <div
        className="fixed inset-0 pointer-events-none transition-all duration-300 ease-out"
        style={{
          background: `radial-gradient(600px at ${50 + mousePos.x}% ${50 + mousePos.y}%, rgba(34, 197, 94, 0.15), transparent 80%)`,
        }}
      />

      {/* Login card */}
      <div className="relative z-10 w-full max-w-md">
        <Card className="border-green-500/30 bg-black/80 backdrop-blur-sm shadow-lg shadow-green-500/10">
          <CardHeader className="space-y-4 pb-8">
            {/* Glitch title */}
            <div className="text-center">
              <CardTitle className="text-5xl font-bold mb-2 relative inline-block">
                <span className="relative z-10 text-green-400">
                  {glitchText}
                </span>
                <span className="absolute inset-0 text-orange-500 opacity-70 blur-sm">
                  {glitchText}
                </span>
                <span
                  className="absolute inset-0 text-green-300 opacity-50"
                  style={{ transform: "translate(2px, 2px)" }}
                >
                  {glitchText}
                </span>
              </CardTitle>
              <CardDescription className="text-orange-400 tracking-wider mt-2">
                ACCESS THE CTF PLATFORM
              </CardDescription>
            </div>

            {/* Progress indicator */}
            <div className="flex items-center gap-2 text-xs text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>SECURE LOGIN PORTAL</span>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Success Alert (from registration) */}
              {showSuccessMessage && (
                <Alert className="border-green-500/50 bg-green-950/50 animate-in fade-in slide-in-from-top-2 duration-300">
                  <CheckCircle2 className="h-4 w-4 text-green-400" />
                  <AlertDescription className="text-green-400">
                    Registration successful! Please login with your credentials.
                  </AlertDescription>
                </Alert>
              )}

              {/* API Error Alert */}
              {isError && (
                <Alert
                  variant="destructive"
                  className="border-red-500/50 bg-red-950/50"
                >
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-red-400">
                    {error?.message ||
                      "Login failed. Please check your credentials."}
                  </AlertDescription>
                </Alert>
              )}

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-green-400 text-sm">
                  EMAIL ADDRESS
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  disabled={isPending}
                  autoComplete="email"
                  className={`bg-slate-950 border ${
                    errors.email && touched.email
                      ? "border-red-500/50 focus-visible:ring-red-500"
                      : "border-green-500/50 focus-visible:ring-green-500"
                  } text-green-400 placeholder-green-900`}
                />
                {errors.email && touched.email && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-green-400 text-sm">
                    PASSWORD
                  </Label>
                  <Link
                    href="/forgot-password"
                    className="text-xs text-orange-400 hover:text-orange-300 underline transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onBlur={() => handleBlur("password")}
                    disabled={isPending}
                    autoComplete="current-password"
                    className={`bg-slate-950 border ${
                      errors.password && touched.password
                        ? "border-red-500/50 focus-visible:ring-red-500"
                        : "border-green-500/50 focus-visible:ring-green-500"
                    } text-green-400 placeholder-green-900 pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 hover:text-green-400 transition-colors"
                    tabIndex={-1}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
                {errors.password && touched.password && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-gradient-to-r from-green-500 to-orange-500 hover:from-green-400 hover:to-orange-400 text-black font-bold py-6 text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    AUTHENTICATING...
                  </>
                ) : (
                  "ACCESS SYSTEM"
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex-col space-y-4 border-t border-green-500/20 pt-6">
            <div className="text-center text-sm">
              <span className="text-green-600">Don&apos;t have an account? </span>
              <Link
                href="/register"
                className="text-orange-400 hover:text-orange-300 underline font-bold transition-colors"
              >
                Register here
              </Link>
            </div>

            <div className="text-center text-xs text-green-700">
              <p>Secure authentication • All connections encrypted</p>
            </div>
          </CardFooter>
        </Card>

        {/* Footer branding */}
        <div className="text-center mt-6 text-xs text-green-700">
          <p>H.V.P.M. College of Engineering • OSINT CTF 2024</p>
        </div>
      </div>
    </div>
  );
}
