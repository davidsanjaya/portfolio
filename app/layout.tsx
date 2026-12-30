import type { Metadata } from "next";
import "./globals.css";

import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "David Sanjaya | Software Developer",
  description:
    "Software Developer with 11+ years of experience building scalable enterprise applications using React.js, Next.js, Blazor, Python, Java and C#.",
  keywords: [
    "David Sanjaya",
    "Software Developer",
    "Blazor",
    "React",
    "Next.js",
    "TypeScript",
    "C#",
    "Portfolio",
    "Python",
    "Java",
    "FastAPI",
    "Sprint Boot",
    "Android",
    "React Native",
  ],
  authors: [
    {
      name: "David Sanjaya",
    },
  ],
  creator: "David Sanjaya",
  robots: {
    index: true,
    follow: true,
  },
  themeColor: "#2563eb",
  metadataBase: new URL("https://davidsanjaya.vercel.app"),
  openGraph: {
    title: "David Sanjaya",
    description: "Software Developer",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  verification: {
    google: "N426_V36MgM3SQo5MXUJPgpikT0GSj0Bbnp9yW3EprY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className={dmSans.className}>{children}</body>
    </html>
  );
}
