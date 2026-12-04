import type { Metadata } from "next";
import { Crimson_Pro, Commissioner } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson-pro",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const commissioner = Commissioner({
  variable: "--font-commissioner",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Healora — Healthcare, made simpler.",
  description:
    "Experience thoughtful, accessible healthcare with a team dedicated to your wellbeing. From everyday consultations to specialist care, we're here to make your healthcare journey simpler.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${crimsonPro.variable} ${commissioner.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="min-h-screen bg-[#FFFFFF] text-[#17243B] font-body selection:bg-[#EAF9FC] selection:text-[#17243B]">
        {children}
      </body>
    </html>
  );
}
