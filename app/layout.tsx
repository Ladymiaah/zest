import type { Metadata } from "next";
import { Afacad, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

// 1. Initialize the font
const afacad = Afacad({
  variable: "--font-afacad",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zest",
  description: "Modern AI Automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      {/* 2. Apply the font class (afacad.className) to the body */}
      <body className={`${afacad.className} ${geistMono.variable} min-h-full flex flex-col antialiased`}>
        <Navbar />
        
          {children}
      </body>
    </html>
  );
}