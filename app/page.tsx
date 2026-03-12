import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

// Middleware handles redirecting signed-in users to /dashboard — no auth check needed here.
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 px-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Shorten your links</h1>
        <p className="max-w-sm text-muted-foreground">
          Create short, shareable links in seconds. Sign in to manage your links from the dashboard.
        </p>
      </div>
      <div className="flex gap-3">
        <SignInButton mode="modal">
          <Button>Sign In</Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button variant="outline">Sign Up</Button>
        </SignUpButton>
      </div>
    </div>
  );
}
