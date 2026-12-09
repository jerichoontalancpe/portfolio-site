import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Jericho Ontalan",
  description:
    "Pre-Sales Technical Engineer & Computer Engineer — cloud solutions, IT infrastructure, graphic design.",
  metadataBase: new URL("https://portfolio-site-green-nine.vercel.app"),
  openGraph: {
    title: "Jericho Ontalan",
    description:
      "Pre-Sales Technical Engineer & Computer Engineer — cloud solutions, IT infrastructure, graphic design.",
    images: [{ url: "/profile.jpg", width: 224, height: 224, alt: "Jericho Ontalan" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
