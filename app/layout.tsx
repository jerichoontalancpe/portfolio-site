import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Jericho Ontalan — Pre-Sales Technical Engineer",
  description:
    "Computer Engineer and Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC. Cloud solutions, IT infrastructure, solution architecture.",
  metadataBase: new URL("https://portfolio-site-green-nine.vercel.app"),
  openGraph: {
    title: "Jericho Ontalan — Pre-Sales Technical Engineer",
    description:
      "Computer Engineer and Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC.",
    images: [{ url: "/profile.jpg", width: 224, height: 224, alt: "Jericho Ontalan" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
