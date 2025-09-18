import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ThemeProvider from "@/components/theme-provider";
import SpecialsTicker from "@/components/specials-ticker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const display = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://haitian-food-restaurant.vercel.app";

export const metadata: Metadata = {
  title: "Haitian Food Restaurant",
  description:
    "Authentic Haitian cuisine — daily specials, online ordering, and reservations.",
  metadataBase: new URL(baseUrl),
  openGraph: {
    type: "website",
    title: "Haitian Food Restaurant",
    description:
      "Authentic Haitian cuisine — daily specials, online ordering, and reservations.",
    url: `${baseUrl}/`,
    siteName: "Haitian Food Restaurant",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Haitian Food Restaurant",
    description:
      "Authentic Haitian cuisine — daily specials, online ordering, and reservations.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} ${display.variable} antialiased font-sans`}>
        <ThemeProvider>
          <div className="min-h-dvh flex flex-col relative overflow-x-clip">
            {/* background flourishes */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-20 bg-[radial-gradient(60%_80%_at_0%_0%,rgba(201,162,39,0.14),transparent_60%),_linear-gradient(135deg,var(--brand-blue)_0%,var(--brand-red)_100%)]" />
              <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full blur-3xl opacity-20 bg-[radial-gradient(60%_80%_at_0%_0%,rgba(201,162,39,0.14),transparent_60%),_linear-gradient(135deg,var(--brand-blue)_0%,var(--brand-red)_100%)]" />
            </div>

            <Navbar />
            <SpecialsTicker />
            <main className="flex-1">
              {/* JSON-LD: Restaurant */}
              <script
                type="application/ld+json"
                suppressHydrationWarning
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Restaurant",
                    name: "Haitian Food Restaurant",
                    servesCuisine: ["Haitian", "Caribbean"],
                    address: {
                      "@type": "PostalAddress",
                      streetAddress: "123 Sample Ave",
                      addressLocality: "New York",
                      addressRegion: "NY",
                      postalCode: "10001",
                      addressCountry: "US",
                    },
                    telephone: "+1-555-555-1234",
                    url: `${baseUrl}/`,
                    menu: `${baseUrl}/menu`,
                    acceptsReservations: true,
                  }),
                }}
              />
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
