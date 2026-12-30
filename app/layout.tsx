import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Krishna Chintakayala — Android Lead | Kotlin · Java · TypeScript · AWS",
  description:
    "Portfolio of Krishna Chintakayala, Android Lead at U.S. Bank. 10+ years building Android and full-stack products across fintech and enterprise — Kotlin, Java, TypeScript, React, Node.js and AWS.",
  metadataBase: new URL("https://krishnachintakayala.com"),
  openGraph: {
    title: "Krishna Chintakayala — Android Lead",
    description:
      "Android Lead at U.S. Bank · AWS Certified · CEH. Kotlin, Java, TypeScript, React, Node.js, AWS.",
    url: "https://krishnachintakayala.com",
    siteName: "Krishna Chintakayala",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
