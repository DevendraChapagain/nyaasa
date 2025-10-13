import type { Metadata } from "next";
import { Inter } from 'next/font/google'
import "./globals.css";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";

export const metadata: Metadata = {
  title: "Nyaasa Creative",
  description: "Marketing Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <html lang="en">
        <body>
          <Navbar />
          <Hero />

          {children}
        </body>
      </html>
    </>
  );
}
