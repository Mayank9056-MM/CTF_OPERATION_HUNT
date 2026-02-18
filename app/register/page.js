"use client";
export const dynamic = "force-dynamic";


import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRegister } from "@/hooks/useRegister";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

// Validation functions
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  // Indian phone number: 10 digits
  const phoneRegex = /^[6-9]\d{9}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
};

const validatePassword = (password) => {
  const errors = [];

  if (password.length < 8) errors.push("At least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("One uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("One lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("One number");
  if (!/[!@#$%^&*]/.test(password)) errors.push("One special character");

  return { valid: errors.length === 0, errors };
};

const validateUsername = (username) => {
  // Username: 3-20 chars, alphanumeric and underscore only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
};

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    playerType: "",
    teamName: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [glitchText, setGlitchText] = useState("REGISTER");

  const { mutate: register, isPending, isError, error } = useRegister();

  // Glitch effect
  useEffect(() => {
    const interval = setInterval(() => {
      const glitchChars = [
        "R",
        "E",
        "G",
        "I",
        "S",
        "T",
        "E",
        "R",
        "@",
        "#",
        "$",
        "3",
        "6",
        "1",
        "5",
        "7",
      ];
      const randomGlitch = Array(8)
        .fill(0)
        .map(() => glitchChars[Math.floor(Math.random() * glitchChars.length)])
        .join("");
      setGlitchText(randomGlitch);
      setTimeout(() => setGlitchText("REGISTER"), 100);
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

  // Validate field
  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Full name is required";
        if (value.trim().length < 3)
          return "Name must be at least 3 characters";
        return null;

      case "username":
        if (!value.trim()) return "Username is required";
        if (!validateUsername(value))
          return "Username: 3-20 chars, alphanumeric & underscore only";
        return null;

      case "email":
        if (!value.trim()) return "Email is required";
        if (!validateEmail(value)) return "Invalid email address";
        return null;

      case "password":
        if (!value) return "Password is required";
        const passwordValidation = validatePassword(value);
        if (!passwordValidation.valid) {
          return `Password must have: ${passwordValidation.errors.join(", ")}`;
        }
        return null;

      case "confirmPassword":
        if (!value) return "Please confirm your password";
        if (value !== formData.password) return "Passwords do not match";
        return null;

      case "phone":
        if (!value.trim()) return "Phone number is required";
        if (!validatePhone(value))
          return "Invalid Indian phone number (10 digits)";
        return null;

      case "playerType":
        if (!value) return "Please select participation type";
        return null;

      case "teamName":
        if (formData.playerType === "team" && !value.trim()) {
          return "Team name is required for team participation";
        }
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
      // Remove confirmPassword before sending to API
      const { confirmPassword, ...submitData } = formData;
      register(submitData);
    }
  };

  // Get password strength
  const getPasswordStrength = (password) => {
    if (!password) return { strength: 0, label: "", color: "" };

    const validation = validatePassword(password);
    const strength = 5 - validation.errors.length;

    if (strength <= 1) return { strength, label: "Weak", color: "bg-red-500" };
    if (strength <= 3)
      return { strength, label: "Fair", color: "bg-orange-500" };
    if (strength <= 4)
      return { strength, label: "Good", color: "bg-yellow-500" };
    return { strength, label: "Strong", color: "bg-green-500" };
  };

  const passwordStrength = getPasswordStrength(formData.password);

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

      {/* Register card */}
      <div className="relative z-10 w-full max-w-xl">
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
                JOIN THE OSINT CTF CHALLENGE
              </CardDescription>
            </div>

            {/* Progress indicator */}
            <div className="flex items-center gap-2 text-xs text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>SECURE REGISTRATION PORTAL</span>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* API Error Alert */}
              {isError && (
                <Alert
                  variant="destructive"
                  className="border-red-500/50 bg-red-950/50"
                >
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-red-400">
                    {error?.message || "Registration failed. Please try again."}
                  </AlertDescription>
                </Alert>
              )}

              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-green-400 text-sm">
                  FULL NAME *
                </Label>
                <Input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  onBlur={() => handleBlur("fullName")}
                  disabled={isPending}
                  className={`bg-slate-950 border ${
                    errors.fullName && touched.fullName
                      ? "border-red-500/50 focus-visible:ring-red-500"
                      : "border-green-500/50 focus-visible:ring-green-500"
                  } text-green-400 placeholder-green-900`}
                />
                {errors.fullName && touched.fullName && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Username */}
              <div className="space-y-2">
                <Label htmlFor="username" className="text-green-400 text-sm">
                  USERNAME *
                </Label>
                <Input
                  id="username"
                  name="username"
                  type="text"
                  placeholder="ghost_hunter"
                  value={formData.username}
                  onChange={(e) =>
                    handleChange("username", e.target.value.toLowerCase())
                  }
                  onBlur={() => handleBlur("username")}
                  disabled={isPending}
                  className={`bg-slate-950 border ${
                    errors.username && touched.username
                      ? "border-red-500/50 focus-visible:ring-red-500"
                      : "border-green-500/50 focus-visible:ring-green-500"
                  } text-green-400 placeholder-green-900 font-mono`}
                />
                {errors.username && touched.username && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.username}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-green-400 text-sm">
                  EMAIL ADDRESS *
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

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-green-400 text-sm">
                  PHONE NUMBER (INDIAN) *
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={(e) =>
                    handleChange("phone", e.target.value.replace(/\D/g, ""))
                  }
                  onBlur={() => handleBlur("phone")}
                  disabled={isPending}
                  maxLength={10}
                  className={`bg-slate-950 border ${
                    errors.phone && touched.phone
                      ? "border-red-500/50 focus-visible:ring-red-500"
                      : "border-green-500/50 focus-visible:ring-green-500"
                  } text-green-400 placeholder-green-900 font-mono`}
                />
                {errors.phone && touched.phone && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-green-400 text-sm">
                  PASSWORD *
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter a strong password"
                    value={formData.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    onBlur={() => handleBlur("password")}
                    disabled={isPending}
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
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Password strength indicator */}
                {formData.password && (
                  <div className="space-y-1">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <div
                          key={level}
                          className={`h-1 flex-1 rounded ${
                            level <= passwordStrength.strength
                              ? passwordStrength.color
                              : "bg-slate-800"
                          } transition-all`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-green-600">
                      Strength:{" "}
                      <span className="text-green-400">
                        {passwordStrength.label}
                      </span>
                    </p>
                  </div>
                )}

                {errors.password && touched.password && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label
                  htmlFor="confirmPassword"
                  className="text-green-400 text-sm"
                >
                  CONFIRM PASSWORD *
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleChange("confirmPassword", e.target.value)
                    }
                    onBlur={() => handleBlur("confirmPassword")}
                    disabled={isPending}
                    className={`bg-slate-950 border ${
                      errors.confirmPassword && touched.confirmPassword
                        ? "border-red-500/50 focus-visible:ring-red-500"
                        : "border-green-500/50 focus-visible:ring-green-500"
                    } text-green-400 placeholder-green-900 pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-green-600 hover:text-green-400 transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {formData.confirmPassword &&
                  formData.confirmPassword === formData.password &&
                  !errors.confirmPassword && (
                    <p className="text-green-400 text-xs flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      Passwords match
                    </p>
                  )}

                {errors.confirmPassword && touched.confirmPassword && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Participation Type */}
              <div className="space-y-2">
                <Label htmlFor="playerType" className="text-green-400 text-sm">
                  PARTICIPATION TYPE *
                </Label>
                <Select
                  value={formData.playerType}
                  onValueChange={(value) => {
                    handleChange("playerType", value);
                    // Clear team name if switching to individual
                    if (value === "player") {
                      handleChange("teamName", "");
                    }
                  }}
                  disabled={isPending}
                >
                  <SelectTrigger
                    className={`bg-slate-950 border ${
                      errors.playerType && touched.playerType
                        ? "border-red-500/50"
                        : "border-green-500/50"
                    } text-green-400`}
                  >
                    <SelectValue placeholder="Select participation type" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-950 border-green-500/50">
                    <SelectItem value="single" className="text-green-400">
                      Individual Player
                    </SelectItem>
                    <SelectItem value="team" className="text-orange-400">
                      Team (2-4 members)
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.playerType && touched.playerType && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.playerType}
                  </p>
                )}
              </div>

              {/* Team Name (conditional) */}
              {formData.playerType === "team" && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <Label htmlFor="teamName" className="text-orange-400 text-sm">
                    TEAM NAME *
                  </Label>
                  <Input
                    id="teamName"
                    name="teamName"
                    type="text"
                    placeholder="Enter your team name"
                    value={formData.teamName}
                    onChange={(e) => handleChange("teamName", e.target.value)}
                    onBlur={() => handleBlur("teamName")}
                    disabled={isPending}
                    className={`bg-slate-950 border ${
                      errors.teamName && touched.teamName
                        ? "border-red-500/50 focus-visible:ring-red-500"
                        : "border-orange-500/50 focus-visible:ring-orange-500"
                    } text-orange-400 placeholder-orange-900`}
                  />
                  {errors.teamName && touched.teamName && (
                    <p className="text-red-400 text-xs flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.teamName}
                    </p>
                  )}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isPending}
                className="w-full bg-gradient-to-r from-green-500 to-orange-500 hover:from-green-400 hover:to-orange-400 text-black font-bold py-6 text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    CREATING ACCOUNT...
                  </>
                ) : (
                  "CREATE ACCOUNT"
                )}
              </Button>
            </form>
          </CardContent>

          <CardFooter className="flex-col space-y-4 border-t border-green-500/20 pt-6">
            <div className="text-center text-sm">
              <span className="text-green-600">Already have an account? </span>
              <Link
                href="/login"
                className="text-orange-400 hover:text-orange-300 underline font-bold transition-colors"
              >
                Login here
              </Link>
            </div>

            <div className="text-center text-xs text-green-700">
              <p>
                By registering, you agree to participate in legal OSINT
                challenges
              </p>
              <p className="mt-1">and follow the event code of conduct.</p>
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
