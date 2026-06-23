import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "PACE Academy | Move Your Career Forward",
  description: "PACE Academy is Sri Lanka's trusted academy for professional and academic skill development, offering practical, industry-focused masterclasses in Research, SPSS, NVivo, Finance, Labour Law, and Business Analytics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-slate-50">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
