# Authentication Patterns (Clerk)

## Absolute Rules
- **Clerk is the ONLY authentication method** for this project. Never implement custom JWT, NextAuth, session cookies, or any other auth library.
- Do not install or reference `next-auth`, `iron-session`, `jose`, `jsonwebtoken`, or any alternative auth package.
- All identity checks must go through `auth()` or `currentUser()` from `@clerk/nextjs/server`.

---

## Package
`@clerk/nextjs` v7 — uses the unified `auth()` API (async, server-only).

---

## Required Environment Variables
Add to `.env.local` (never commit):
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_aG9seS1qYWNrYWwtNzUuY2xlcmsuYWNjb3VudHMuZGV2JA

CLERK_SECRET_KEY=sk_test_XxMR3MTc0kdi4iWHV90YE2Iex8gIbkwn6h7G4kc6ZV
```
No `NEXT_PUBLIC_CLERK_SIGN_IN_URL` or `NEXT_PUBLIC_CLERK_SIGN_UP_URL` are needed — sign-in and sign-up are **always modals**, never dedicated pages.

---

## Middleware — Route Protection

Create `middleware.ts` at the project root. This is the single place that enforces auth:

```ts
// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isPublicRoute = createRouteMatcher([
  "/",          // landing page — public, but redirects signed-in users to /dashboard
  "/:slug",     // short-link redirect handler — always public
]);

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();

  // Redirect authenticated users away from the landing page to the dashboard
  if (userId && req.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // Protect every non-public route
  if (!isPublicRoute(req)) {
    await auth.protect();
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jinja2|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

### Protected Routes
| Route | Auth required | Behaviour for unauthenticated user |
|-------|:---:|---|
| `/` | No | If signed in → redirect to `/dashboard` |
| `/dashboard` | Yes | `auth.protect()` triggers sign-in modal |
| `/api/links` | Yes | Returns 401 JSON |
| `/:slug` | No | Public redirect handler |

---

## Sign-In & Sign-Up: Always Modal — Never Dedicated Pages

**Do not create** `app/(auth)/sign-in/` or `app/(auth)/sign-up/` page routes.  
Sign-in and sign-up must open as **Clerk modal overlays** triggered by buttons.

### Root Layout — ClerkProvider with Modal Mode

The `<ClerkProvider>` in `app/layout.tsx` must set modal behaviour:

```tsx
// app/layout.tsx
import { ClerkProvider, SignInButton, SignUpButton, UserButton, Show } from "@clerk/nextjs";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClerkProvider>
          <header>
            <Show when="signed-out">
              {/* mode="modal" — required on every SignInButton and SignUpButton */}
              <SignInButton mode="modal">
                <button>Sign In</button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button>Sign Up</button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
```

**Rules:**
- `mode="modal"` is **required** on every `<SignInButton>` and `<SignUpButton>` anywhere in the app.
- Never use `<SignIn />` or `<SignUp />` as full-page components — these render the full Clerk form and are forbidden in this project.
- Never navigate to `/sign-in` or `/sign-up` paths — they do not exist.

---

## Server-Side Auth Patterns

### In Server Components
```ts
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { userId } = await auth();
  // Middleware already protects /dashboard, but double-check defensively:
  if (!userId) redirect("/");

  const links = await getLinksByUser(userId);
  return <LinksList links={links} />;
}
```

### In Route Handlers
```ts
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  // ...proceed with DB query scoped to userId
}
```

### In Server Actions
```ts
"use server";
import { auth } from "@clerk/nextjs/server";

export async function createLinkAction(formData: FormData) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");
  // ...
}
```

> Always call `auth()` from `@clerk/nextjs/server` — never from `@clerk/nextjs` (client import) in a server context.

---

## Client-Side Auth Patterns

Only use Clerk client hooks inside `"use client"` components:

```tsx
"use client";
import { useAuth } from "@clerk/nextjs";

export function ConditionalUI() {
  const { isSignedIn, userId } = useAuth();
  if (!isSignedIn) return null;
  return <p>Your ID: {userId}</p>;
}
```

**Do not** read `userId` from client components for DB queries — always pass data down from Server Components via props.

---

## Home Page Redirect Logic

The landing page (`app/page.tsx`) is public, but a signed-in user must **never** see it — they are always redirected to `/dashboard` by the middleware. The page component itself does not need to handle this redirect.

```ts
// app/page.tsx — no auth check needed here; middleware handles the redirect
export default function HomePage() {
  // Render landing page content for unauthenticated visitors only
}
```

---

## Security Rules
- **Never** trust `userId` from request bodies, query params, or client-sent headers. Always read it from `auth()`.
- **Always** scope all DB reads and mutations to the authenticated `userId`.
- `auth()` and `currentUser()` are server-only — never call them in Client Components.
- Use `auth()` when only `userId` is needed. Use `currentUser()` only when user profile data (name, email, avatar) is required — it makes an extra network call.
