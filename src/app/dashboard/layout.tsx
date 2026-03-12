"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthGuard } from "@/components/auth-guard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard fallback="dashboard">
      <DashboardShell>{children}</DashboardShell>
    </AuthGuard>
  );
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.replace("/");
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border flex items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="font-semibold text-foreground">
            App
          </Link>
          <nav className="flex gap-1">
            <Link
              href="/dashboard"
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                pathname === "/dashboard"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
            >
              Dashboard
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground hidden sm:inline">
            {user?.email}
          </span>
          <ThemeToggle />
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground hover:bg-accent"
          >
            Log out
          </button>
        </div>
      </header>
      <main className="flex-1 p-4 md:p-6">{children}</main>
    </div>
  );
}
