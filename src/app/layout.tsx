import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
export const metadata: Metadata = { title: "The White House Of Victoria Falls", description: "Private six-suite villa lodge minutes from Victoria Falls. Book direct." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={inter.variable + " " + fraunces.variable}>{children}</body></html>;
}
