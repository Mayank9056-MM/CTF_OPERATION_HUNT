import { Suspense } from "react";
import LoginPage from "@/components/login-page";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Login",
  description: `Sign in to access ${SITE_CONFIG.fullTitle} challenges, stats, and live leaderboard.`,
  alternates: { canonical: "/login" },
  openGraph: {
    title: `Login | ${SITE_CONFIG.name}`,
    description: `Sign in to ${SITE_CONFIG.fullTitle}.`,
    url: "/login",
  },
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 flex items-center justify-center font-mono text-green-400">
          Initializing portal...
        </div>
      }
    >
      <LoginPage />
    </Suspense>
  );
}
