import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import VideoBackground from "../components/VideoBackground";
import IntroAnimation from "../components/IntroAnimation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BOUQALBA Ziyad - Portfolio",
  description: "Portfolio de Ziyad BOUQALBA, étudiant en BUT3 Informatique",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#141414] text-white min-h-screen`}
      >
        <IntroAnimation />
        <VideoBackground />
        <Header />
        {children}
        <footer className="mt-12 border-t border-zinc-800 bg-[#141414] px-4 py-8 text-center text-sm text-zinc-500 sm:px-6 md:px-8">
          <div className="mb-4 flex justify-center gap-6">
            <a
              href="https://github.com/zbouqalba"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-300 transition-colors"
            >
              GitHub
            </a>
            <span className="text-zinc-700">•</span>
            <a
              href="#Contact"
              className="hover:text-zinc-300 transition-colors"
            >
              Contact
            </a>
          </div>
          {new Date().getFullYear()} BOUQALBA Ziyad. Tous droits réservés.
        </footer>
      </body>
    </html>
  );
}
