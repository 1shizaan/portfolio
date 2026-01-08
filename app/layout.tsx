import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mohi Uddin | AI Systems Engineer & Problem Solver",
  description: "I don't build AI projects. I build solutions to real problems that happen to use AI. Portfolio of Mohammed Mohi Uddin - BTech CS (Data Science) at SVIT Hyderabad.",
  keywords: ["AI Engineer", "Machine Learning", "Full Stack Developer", "Portfolio", "Mohi Uddin", "OptiXon", "MatchLedger AI"],
  authors: [{ name: "Mohammed Mohi Uddin" }],
  openGraph: {
    title: "Mohi Uddin | AI Systems Engineer",
    description: "Building solutions to real problems that happen to use AI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
