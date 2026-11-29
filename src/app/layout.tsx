import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCta from "@/components/FloatingCta";

const heading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});


export const metadata: Metadata = {
  title: {
    default: "Eric K. Roberts Attorney at Law | Mobile, AL",
    template: "%s | Eric K. Roberts Attorney at Law",
  },
  description:
    "Personal injury and criminal defense attorney in Mobile, Alabama. Car accidents, wrongful death, nursing home abuse, and more. Call (251) 433-0357.",
  robots: { index: false, follow: false }, // remove at launch 
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return ( 
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col bg-white font-body text-slate-900 antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <FloatingCta />
      </body>
    </html>
  );
}
