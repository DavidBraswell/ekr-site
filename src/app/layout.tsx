import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const heading = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});


export const metadata: Metadata = {
  title: "Eric K. Roberts Attorney at Law | Mobile, AL",
  description: "Personal injury and criminal defense attorney in Mobile, Alabama. Dedicated, personalized legal representation. Call (251) 433-0357. ",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body className="bg-white font-body text-slate-900 antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
