import type { Metadata, Viewport } from "next";
import "./globals.css";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "Warranty",
  description: "Save and track warranty cards for your household appliances",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Warranty",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#3d9f6b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-hand" style={{ background: "var(--paper)", color: "var(--ink)" }}>
        <main className="max-w-lg mx-auto min-h-screen pb-24 px-4 pt-4">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
