import type { Metadata } from "next";
import { Amiri, Aref_Ruqaa } from "next/font/google";
import { wedding } from "@/config/wedding";
import "./globals.css";
const serif = Amiri({ subsets: ["arabic","latin"], weight: ["400","700"], variable: "--f-serif" });
const script = Aref_Ruqaa({ subsets: ["arabic","latin"], weight: ["400","700"], variable: "--f-script" });
export const metadata: Metadata = { title: `دعوة زفاف ${wedding.couple.join(" و")}`, robots: { index: false } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="ar" dir="rtl" className={`${serif.variable} ${script.variable}`}><body>{children}</body></html>;
}
