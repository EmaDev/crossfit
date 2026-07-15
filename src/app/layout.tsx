import { Barlow_Condensed, Manrope } from "next/font/google";
import type { Metadata, Viewport } from "next";
import { appConfig } from "@/lib/app.config";
import "./globals.css";
import { PwaInstallPrompt } from "@/components/molecules/PwaInstallPrompt";
import { TabBar } from "@/components/molecules/TabBar";
import { AppSplash } from "@/components/organisms/AppSplash";
import { AuthProvider } from "@/providers/AuthProvider";
import { ServiceWorkerProvider } from "@/providers/ServiceWorkerProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

// ─── METADATA ───────────────────────────────────
export const metadata: Metadata = {
  title: appConfig.name,
  description: "Rutina del día, temporizadores y calculadora de RM para CrossFit Team 19:30.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: appConfig.name,
  },
  formatDetection: {
    telephone: false,
  },
};

// ─── VIEWPORT (PWA: sin zoom, safe area) ────────
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  minimumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

// ─── ROOT LAYOUT ────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${barlowCondensed.variable} ${manrope.variable}`}
    >
      <body className="min-h-dvh bg-surface text-foreground antialiased">
        <ThemeProvider>
          <ServiceWorkerProvider>
            <AuthProvider>
              <AppSplash />
              <div className="relative w-full max-w-[430px] mx-auto min-h-dvh bg-surface">
                {children}
              </div>
              <TabBar />
              <PwaInstallPrompt appName={appConfig.name} />
            </AuthProvider>
          </ServiceWorkerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
