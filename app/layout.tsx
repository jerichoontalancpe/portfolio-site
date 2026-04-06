import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jericho Ontalan | Portfolio",
  description: "Computer Engineering graduate skilled in cloud solutions, pre-sales engineering, IT infrastructure, and creative design.",
  metadataBase: new URL("https://jericho-ontalan.vercel.app"),
  openGraph: {
    title: "Jericho Ontalan | Portfolio",
    description: "Computer Engineering graduate skilled in cloud solutions, pre-sales engineering, IT infrastructure, and creative design.",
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
