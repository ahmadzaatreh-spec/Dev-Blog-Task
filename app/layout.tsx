import type { Metadata } from "next";
import type { ReactNode } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "devblog",
    template: "%s | devblog"
  },
  description: "Written by developers, for developers."
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({
  children
}: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="main-content">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}