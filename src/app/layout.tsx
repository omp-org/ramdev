import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import LoadingScreen from "@/components/LoadingScreen";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ramdev Restaurant | Authentic Rajasthani Dal Baati in Pune",
  description: "Experience the royal taste of Rajasthan at Ramdev Restaurant, Pune. Famous for Dal Baati Special, Paneer delicacies, and traditional Khoba Roti. Order now on WhatsApp!",
  keywords: ["Ramdev Restaurant", "Pune", "Viman Nagar", "Rajasthani Food", "Dal Baati", "Vegetarian Restaurant"],
  openGraph: {
    title: "Ramdev Restaurant | Authentic Rajasthani Flavors",
    description: "The best Dal Baati Special in Pune. Premium UI/UX dining experience.",
    images: ["/images/dal-baati.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-earthy-50`}
      >
        <LoadingScreen />
        <GoogleAnalytics GA_MEASUREMENT_ID="G-XXXXXXXXXX" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
