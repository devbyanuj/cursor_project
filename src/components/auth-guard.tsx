"use client";

import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

type AuthGuardProps = {
  children: React.ReactNode;
  fallback?: "home" | "dashboard";
};

/** Redirects to / if not logged in when fallback is "dashboard"; redirects to /dashboard if logged in when fallback is "home". */
export function AuthGuard({ children, fallback = "home" }: AuthGuardProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (isLoading) return;
    if (fallback === "home" && user) {
      router.replace("/dashboard");
      return;
    }
    if (fallback === "dashboard" && !user) {
      router.replace("/login");
      return;
    }
  }, [user, isLoading, fallback, router]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="text-muted-foreground">Loading…</span>
      </div>
    );
  }

  if (fallback === "dashboard" && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="text-muted-foreground">Redirecting to login…</span>
      </div>
    );
  }

  return <>{children}</>;
}
