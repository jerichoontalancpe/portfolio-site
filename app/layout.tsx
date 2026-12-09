import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Cursor from "./components/Cursor";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Jericho Ontalan — Pre-Sales Technical Engineer",
  description:
    "Computer Engineer and Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC. Cloud solutions, IT infrastructure, solution architecture.",
  metadataBase: new URL("https://portfolio-site-green-nine.vercel.app"),
  openGraph: {
    title: "Jericho Ontalan — Pre-Sales Technical Engineer",
    description:
      "Computer Engineer and Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC. Cloud solutions, IT infrastructure, solution architecture.",
    url: "https://portfolio-site-green-nine.vercel.app",
    siteName: "Jericho Ontalan",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Jericho Ontalan — Pre-Sales Technical Engineer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jericho Ontalan — Pre-Sales Technical Engineer",
    description:
      "Computer Engineer and Pre-Sales Technical Engineer at Stellar IT Consulting Services OPC.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Cursor />
        {children}
      </body>
    </html>
  );
}
