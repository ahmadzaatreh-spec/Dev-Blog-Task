import layoutStyles from "./Layout.module.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";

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

        <main className={layoutStyles["main-content"]}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}