import type { Metadata } from "next";
import { Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import { wedding } from "@/config/wedding";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400","600"], variable: "--f-serif" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--f-script" });
export const metadata: Metadata = { title: `${wedding.couple.join(" & ")}, ${wedding.date}`, robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${serif.variable} ${script.variable}`}><body>{children}</body></html>;
}
