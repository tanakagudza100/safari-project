import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import "./globals.css";

// Font configurations
const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: '--font-playfair',
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  title: {
    default: "Wilderness Namibia | Luxury Safari Camps & Experiences",
    template: "%s | Wilderness Namibia"
  },
  description: "Experience the raw beauty of Namibia with our exclusive safari camps. Four extraordinary destinations offering luxury accommodation and unforgettable wildlife experiences in Africa's last great wilderness.",
  keywords: ["Namibia safari", "luxury safari camps", "wilderness", "Doro Nawas", "Damaraland", "Skeleton Coast", "Sossusvlei", "Africa travel"],
  authors: [{ name: "Wilderness Destinations" }],
  creator: "Wilderness Destinations",
  publisher: "Wilderness Namibia",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://wilderness-namibia.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Wilderness Namibia | Luxury Safari Camps & Experiences",
    description: "Experience the raw beauty of Namibia with our exclusive safari camps. Four extraordinary destinations in Africa's last great wilderness.",
    url: "https://wilderness-namibia.com",
    siteName: "Wilderness Namibia",
    images: [
      {
        url: "/images/hero-home/1741347488261_Final-Hoanib-11.jpg",
        width: 1200,
        height: 630,
        alt: "Wilderness Namibia - Luxury Safari Experience",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wilderness Namibia | Luxury Safari Camps & Experiences",
    description: "Experience the raw beauty of Namibia with our exclusive safari camps. Four extraordinary destinations in Africa's last great wilderness.",
    images: ["/images/hero-home/1741347488261_Final-Hoanib-11.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: "verification_token_here",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body className="font-inter antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
