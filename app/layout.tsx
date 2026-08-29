import type { Metadata } from "next";
import { Suspense } from "react";
import { Stack_Sans_Notch, Montserrat, Geist } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";
import ScrollToTop from "./components/ScrollToTop";
import CookieConsent from "./components/CookieConsent";
import NewsletterPopup from "./components/NewsletterPopup";
import ClientIntakeForm from "./components/ClientIntakeForm";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { cn } from "@/lib/utils";
import { buildStructuredData } from "@/lib/metadata";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

const newRocker = Stack_Sans_Notch({
  variable: "--font-new-rocker",
  subsets: ["latin"],
  weight: "400",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = process.env.SITE_URL || "https://www.newlifeconsulting.com";

export const metadata: Metadata = {
  title: {
    default: "New Life Consulting | Credit Consulting for Everyday People",
    template: "%s | New Life Consulting",
  },
  description: "Credit education and consulting for everyday people. Rebuild your credit. Reclaim your future. Credit consulting, dispute guidance, and credit profile optimization.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: "New Life Consulting",
    locale: "en_US",
    type: "website",
    images: [{ url: `${SITE_URL}/api/og?title=New%20Life%20Consulting&subtitle=Credit%20Consulting%20for%20Everyday%20People&image=/images/Screenshot_20260627_184529_209.jpg`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: [`${SITE_URL}/api/og?title=New%20Life%20Consulting&subtitle=Credit%20Consulting%20for%20Everyday%20People&image=/images/Screenshot_20260627_184529_209.jpg`],
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", newRocker.variable, montserrat.variable, "font-sans", geist.variable)}
    >
      <head>
        <link href="https://fonts.cdnfonts.com/css/digital-7-mono" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData()) }}
        />
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 4000,
            style: {
              background: "hsl(var(--card))",
              color: "hsl(var(--card-foreground))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "12px",
              padding: "12px 16px",
              fontSize: "14px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            },
            success: {
              iconTheme: {
                primary: "hsl(142, 76%, 36%)",
                secondary: "hsl(142, 76%, 96%)",
              },
            },
            error: {
              iconTheme: {
                primary: "hsl(0, 84%, 60%)",
                secondary: "hsl(0, 84%, 96%)",
              },
            },
          }}
        />
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <CookieConsent />
        <NewsletterPopup />
        <Suspense>
          <ClientIntakeForm />
        </Suspense>
      </body>
    </html>
  );
}