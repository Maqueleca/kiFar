"use client";

import Link from "next/link";
import { useId } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Stethoscope } from "lucide-react";

function AuthIllustration({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const sky = `${id}-sky`;
  const glow = `${id}-glow`;
  const hill = `${id}-hill`;
  const mist = `${id}-mist`;

  return (
    <svg
      viewBox="0 0 800 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#73bead" />
          <stop offset="38%" stopColor="#268573" />
          <stop offset="72%" stopColor="#0c4038" />
          <stop offset="100%" stopColor="#012019" />
        </linearGradient>
        <radialGradient id={glow} cx="58%" cy="28%" r="42%">
          <stop offset="0%" stopColor="#5eead4" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#14b8a6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#03362a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={hill} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#15544a" />
          <stop offset="100%" stopColor="#012019" />
        </linearGradient>
        <linearGradient id={mist} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ccfbf1" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#a7d7cb" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="800" height="900" fill={`url(#${sky})`} />
      <rect width="800" height="900" fill={`url(#${glow})`} />

      <ellipse cx="90" cy="190" rx="240" ry="90" fill="#edf7f4" opacity="0.22" />
      <ellipse cx="680" cy="140" rx="260" ry="100" fill="#f0fdfa" opacity="0.2" />
      <ellipse cx="380" cy="260" rx="300" ry="110" fill="#d3ebe4" opacity="0.14" />
      <ellipse cx="520" cy="420" rx="280" ry="90" fill="#ccfbf1" opacity="0.1" />
      <ellipse cx="160" cy="470" rx="200" ry="70" fill="#edf7f4" opacity="0.12" />

      <path
        d="M0 600 C 150 510, 260 560, 380 470 C 510 370, 590 440, 800 360 L 800 900 L 0 900 Z"
        fill={`url(#${hill})`}
      />
      <path
        d="M0 700 C 190 620, 330 680, 490 600 C 630 530, 710 580, 800 510 L 800 900 L 0 900 Z"
        fill="#012019"
        opacity="0.58"
      />
      <rect width="800" height="300" y="600" fill={`url(#${mist})`} />

      <g transform="translate(430 200)">
        <polygon
          points="0,-96 84,48 -84,48"
          fill="none"
          stroke="#ccfbf1"
          strokeWidth="6"
          opacity="0.9"
        />
        <polygon points="0,-58 48,26 -48,26" fill="#5eead4" opacity="0.4" />
        <circle cx="0" cy="-6" r="12" fill="#f0fdfa" />
      </g>

      <g transform="translate(228 532)" fill="#012019" opacity="0.78">
        <rect x="30" y="22" width="86" height="92" rx="5" />
        <polygon points="16,26 73,-22 130,26" />
        <rect x="58" y="64" width="30" height="50" rx="2" fill="#0c4038" />
        <circle cx="73" cy="6" r="11" fill="#2dd4bf" opacity="0.75" />
      </g>

      <g transform="translate(386 558)" fill="#012019">
        <circle cx="20" cy="12" r="12" />
        <path d="M4 64 C 7 30, 33 30, 36 64 Z" />
        <rect x="8" y="62" width="9" height="32" rx="2" />
        <rect x="23" y="62" width="9" height="32" rx="2" />
      </g>
    </svg>
  );
}

const panelEase = [0.22, 1, 0.36, 1] as const;

export function AuthSplitLayout({
  children,
  headline = "Faça parte de algo",
  accent = "essencial",
}: {
  children: React.ReactNode;
  headline?: string;
  accent?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const pathname = usePathname();
  const reversed = pathname.startsWith("/registro");

  return (
    <div className="h-screen w-screen overflow-hidden bg-white text-forest-950">
      <main className="relative h-full w-full">
        <section
          className={`h-full w-full overflow-y-auto bg-white lg:absolute lg:inset-y-0 lg:w-[46%] lg:transition-[left] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reversed ? "lg:left-[54%]" : "lg:left-0"
          }`}
        >
          <div className="flex min-h-full items-center justify-center px-8 py-10 sm:px-12 lg:px-16">
            <div className="w-full max-w-[420px]">
              <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-900 text-white">
                  <Stethoscope className="h-4 w-4 text-mint-300" />
                </span>
                <span className="text-lg font-extrabold tracking-tight text-forest-900">Ki-Farma</span>
              </Link>
              <AnimatePresence mode="wait">
                <motion.div
                  key={pathname}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: panelEase }}
                >
                  {children}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <aside
          className={`z-10 hidden lg:absolute lg:inset-y-0 lg:block lg:w-[54%] lg:p-[10px] lg:transition-[left] lg:duration-700 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reversed ? "lg:left-0" : "lg:left-[46%]"
          }`}
        >
          <div className="relative h-full overflow-hidden rounded-[2rem] shadow-elevated">
            <AuthIllustration id={`${uid}-panel`} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-forest-950/10" />

            <Link
              href="/"
              className="absolute right-8 top-8 flex h-11 w-11 items-center justify-center rounded-full bg-forest-950 text-white shadow-pill transition hover:bg-forest-900"
              aria-label="Ir para a página inicial"
            >
              <Stethoscope className="h-5 w-5 text-mint-300" />
            </Link>

            <p className="absolute bottom-10 left-10 max-w-[320px] text-[32px] font-semibold leading-tight tracking-tight text-white">
              {headline} <span className="font-extrabold">{accent}</span>
            </p>
          </div>
        </aside>
      </main>
    </div>
  );
}

export const authFieldClass =
  "w-full rounded-xl bg-sage-100/90 px-4 py-3.5 text-sm text-forest-950 outline-none transition placeholder:text-forest-700/55 focus:bg-sage-50 focus:ring-2 focus:ring-forest-900/12";

export const authLabelClass = "mb-2 block text-[13px] font-medium text-forest-700";
