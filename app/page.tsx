import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { ArrowRight, CheckCircle2, LayoutDashboard, Link2, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Instant Shortening",
    description:
      "Paste any URL and get a short link in seconds. No complicated setup required.",
  },
  {
    icon: Link2,
    title: "Custom Slugs",
    description:
      "Choose your own memorable short URL slugs to make links easy to recognise and share.",
  },
  {
    icon: LayoutDashboard,
    title: "Manage All Links",
    description:
      "View, copy, and delete all your shortened links from one clean dashboard.",
  },
  {
    icon: Shield,
    title: "Private & Secure",
    description:
      "Your links are scoped to your account. Only you can view and manage them.",
  },
];

const steps = [
  {
    step: "1",
    title: "Create an account",
    description:
      "Sign up for free in seconds using our secure sign-up modal — no email confirmation needed.",
  },
  {
    step: "2",
    title: "Shorten a URL",
    description:
      "Paste your long URL into the dashboard and get a short link instantly.",
  },
  {
    step: "3",
    title: "Share your link",
    description:
      "Copy your short link and share it anywhere — social media, emails, or messages.",
  },
];

// Middleware handles redirecting signed-in users to /dashboard — no auth check needed here.
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center gap-10 px-4 py-24 text-center">
        <div className="flex flex-col items-center gap-5">
          <Badge variant="secondary" className="gap-1.5 rounded-full px-3 py-1">
            <Zap className="size-3" />
            Fast &amp; Free Link Shortener
          </Badge>
          <h1 className="max-w-2xl text-5xl font-bold tracking-tight sm:text-6xl">
            Shorten your links.{" "}
            <span className="text-primary">Share faster.</span>
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            Create short, memorable links in seconds. Manage everything from your
            personal dashboard — no clutter, no hassle.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <SignUpButton mode="modal">
            <Button size="lg" className="gap-2">
              Get started for free
              <ArrowRight />
            </Button>
          </SignUpButton>
          <SignInButton mode="modal">
            <Button size="lg" variant="outline">
              Sign In
            </Button>
          </SignInButton>
        </div>
      </section>

      {/* Features */}
      <section className="border-t bg-muted/30 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <h2 className="text-3xl font-bold tracking-tight">Everything you need</h2>
            <p className="max-w-md text-muted-foreground">
              A simple, powerful set of features built to make link sharing effortless.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="gap-4 py-6">
                <CardHeader className="gap-3 px-6">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-base">{title}</CardTitle>
                </CardHeader>
                <CardContent className="px-6">
                  <CardDescription>{description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
            <p className="max-w-md text-muted-foreground">
              Get your first short link up and running in under a minute.
            </p>
          </div>
          <div className="flex flex-col gap-8">
            {steps.map(({ step, title, description }) => (
              <div key={step} className="flex gap-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary/10 text-sm font-bold text-primary">
                  {step}
                </div>
                <div className="flex flex-col gap-1 pt-1.5">
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-muted/30 px-4 py-20">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
          <CheckCircle2 className="size-12 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight">Ready to get started?</h2>
          <p className="text-muted-foreground">
            Join users who shorten links every day. It&apos;s free, fast, and takes
            seconds to set up.
          </p>
          <SignUpButton mode="modal">
            <Button size="lg" className="gap-2">
              Create your free account
              <ArrowRight />
            </Button>
          </SignUpButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t px-4 py-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Link2 className="size-4 text-primary" />
            LinkShortener
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} LinkShortener. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
