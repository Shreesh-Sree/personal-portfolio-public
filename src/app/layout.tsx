import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Doto } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ReducedMotionProvider } from "@/lib/motion/ReducedMotionContext";
import { ThemeProvider } from "@/lib/ThemeContext";
import { ToastProvider } from "@/components/ui/Toast";
import { ClientProviders } from "@/components/layout/ClientProviders";
import { RollbarProvider } from "@/components/analytics/RollbarProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import { FuturisticOverlay } from "@/components/layout/FuturisticOverlay";
import { SyntaxHighlightTheme } from "@/components/mdx/SyntaxHighlightTheme";
import { SoundProvider } from "@/lib/sound/SoundContext";
import { Deferred } from "@/components/utils/Deferred";

// Space Grotesk - Primary font for body and headings
const spaceGrotesk = Space_Grotesk({
  variable: "--font-primary",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700"],
  preload: true,
});

// Doto - Accent font for orange/accent colored text
const doto = Doto({
  variable: "--font-accent",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://shreesh.algoqx.tech"),
  title: {
    default: "Shreesh",
    template: "%s | Shreesh",
  },
  description: "Developer. Building things that resist settling.",

  generator: "Next.js",
  applicationName: "Shreesh Portfolio",
  referrer: "origin-when-cross-origin",
  keywords: [
    "Next.js", 
    "React", 
    "TypeScript", 
    "Tailwind CSS", 
    "Supabase", 
    "Framer Motion", 
    "Vercel", 
    "PostgreSQL",
    "PWA",
    "Shreesh", 
    "Sreesanth R", 
    "Design Engineer", 
    "Creative Developer"
  ],
  authors: [{ name: "Sreesanth R" }],
  creator: "Sreesanth R",
  icons: {
    icon: "/icos.png",
    shortcut: "/icos.png",
    apple: "/icos.png",
  },
  alternates: {
    canonical: "https://shreesh.algoqx.tech",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shreesh.algoqx.tech",
    siteName: "Shreesh",
    title: "Shreesh",
    description: "Developer. Building things that resist settling.",
    images: ["/icos.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreesh",
    description: "Developer. Building things that resist settling.",
    images: ["/icos.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
};

/**
 * Renders the application's root HTML structure and global providers.
 *
 * Wraps the page `children` with global layout elements and context providers
 * (theme, motion preference, toasts, error monitoring, sound, smooth scrolling)
 * and includes deferred client-only providers and optional production analytics.
 *
 * @param children - The page content to render inside the main content area (`#main-content`)
 * @returns The root HTML element containing head links, body with global providers, and the main content
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* DNS prefetch for faster API connections */}
        <link rel="dns-prefetch" href={process.env.NEXT_PUBLIC_SUPABASE_URL} />
        <link rel="preconnect" href={process.env.NEXT_PUBLIC_SUPABASE_URL} crossOrigin="anonymous" />

      </head>
      <body
        className={`${spaceGrotesk.variable} ${doto.variable} antialiased`}
        suppressHydrationWarning
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <SyntaxHighlightTheme />
          <ReducedMotionProvider>
            <ToastProvider>
              <RollbarProvider />
              <SoundProvider>
                <SmoothScroll>
                  <SiteHeader />
                  <FuturisticOverlay />
                  {/* Mobile Bottom Navigation - Visible only on small screens */}
                  <MobileBottomNav />
                  <main id="main-content" className="relative pb-24 lg:pb-0">
                    {children}
                  </main>
                </SmoothScroll>
                
                {/* Heavy client components loaded after initial render */}
                <Deferred>
                  <ClientProviders />
                </Deferred>
              </SoundProvider>
            </ToastProvider>
          </ReducedMotionProvider>
        </ThemeProvider>
        
        <Deferred>
            {process.env.NODE_ENV === "production" && (
              <>
                <Analytics />
                <SpeedInsights />
              </>
            )}
        </Deferred>
      </body>
    </html>
  );
}