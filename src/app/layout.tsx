import type { Metadata } from "next";
import { Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import "./landing.css";
import { KiFarmaProvider } from "@/context/KiFarmaContext";
import { ToastContainer } from "@/components/ui/ToastContainer";
import { AuthRouteFrame } from "@/components/auth/AuthRouteFrame";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: "Ki-Farma — Sistema de Gestão Farmacêutica Angola",
  description: "Plataforma centralizada de gestão para farmácias, reservas, receitas médicas e administração farmacêutica em Angola.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-AO" className={`${inter.variable} ${dmMono.variable}`}>
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased text-neutral-900 min-h-screen">
        <KiFarmaProvider>
          <AuthRouteFrame>{children}</AuthRouteFrame>
          <ToastContainer />
        </KiFarmaProvider>
      </body>
    </html>
  );
}
