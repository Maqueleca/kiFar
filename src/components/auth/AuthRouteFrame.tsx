"use client";

import { usePathname } from "next/navigation";
import { AuthSplitLayout } from "@/components/auth/AuthSplitLayout";

const AUTH_ROUTES = ["/login", "/registro"];

export function AuthRouteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuth = AUTH_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));

  if (!isAuth) {
    return children;
  }

  return <AuthSplitLayout>{children}</AuthSplitLayout>;
}
