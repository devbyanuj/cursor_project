import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { AuthGuard } from "@/components/auth-guard";

export default function Home() {
  return (
    <AuthGuard fallback="home">
      <div className="min-h-screen flex flex-col">
        <header className="border-b border-border flex items-center justify-between px-4 py-3 md:px-6">
          <span className="font-semibold text-foreground">App</span>
          <ThemeToggle />
        </header>
        <main className="flex-1 flex flex-col items-center justify-center px-4 py-16">
          <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">
            Welcome
          </h1>
          <p className="text-muted-foreground mb-8 max-w-sm text-center">
            Sign in or create an account to continue.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/login"
              className="rounded-lg bg-primary px-6 py-3 text-center text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
            >
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-lg border border-border bg-card px-6 py-3 text-center text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Sign up
            </Link>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
