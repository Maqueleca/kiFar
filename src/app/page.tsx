"use client";

import dynamic from "next/dynamic";

const HomeLanding = dynamic(
  () => import("@/components/landing/HomeLanding").then((m) => m.HomeLanding),
  { ssr: false, loading: () => <div className="min-h-screen bg-[#f3f3f3]" /> }
);

export default function HomePage() {
  return <HomeLanding />;
}
