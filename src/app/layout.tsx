import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/AppShell";
import { GranolaProvider } from "@/lib/store";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Granola — pack an ideal day",
  description: "Outdoor itineraries from friends who know the trails, towns, and best stops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} ${figtree.variable} font-body antialiased`}>
        <GranolaProvider>
          <AppShell>{children}</AppShell>
        </GranolaProvider>
      </body>
    </html>
  );
}
