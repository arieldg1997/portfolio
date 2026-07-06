import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ariel Dapia Graziani — Data Architect",
  description:
    "Data Architect and Senior Data Engineer with 5+ years of experience designing governed, scalable, AI-ready data platforms on AWS and Databricks.",
  openGraph: {
    title: "Ariel Dapia Graziani — Data Architect",
    description:
      "Governed, Scalable & AI-Ready Data Platforms. 5+ years designing enterprise data architectures on AWS and Databricks.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
