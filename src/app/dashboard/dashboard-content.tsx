"use client";

import { useAuth } from "@/context/auth-context";

export function DashboardContent() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground mb-1">
        Dashboard
      </h1>
      <p className="text-muted-foreground mb-8">
        Welcome back, {user?.name ?? user?.email ?? "User"}.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-semibold text-foreground mb-1">Overview</h2>
          <p className="text-sm text-muted-foreground">
            Your account is active. This is a basic dashboard — add your own sections and data here.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-6">
          <h2 className="font-semibold text-foreground mb-1">Profile</h2>
          <p className="text-sm text-muted-foreground">
            Email: {user?.email ?? "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
