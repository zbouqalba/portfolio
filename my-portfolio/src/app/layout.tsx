import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import VideoBackground from "../components/VideoBackground";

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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <VideoBackground />
        <Header />
        {children}
        <footer className="sticky bottom-0 border-t border-gray-200 bg-white/90 px-4 py-6 text-center text-sm text-gray-600 backdrop-blur-sm dark:border-gray-800 dark:bg-gray-950/90 dark:text-gray-400 sm:px-6 md:px-8">
          <div className="mt-2 flex justify-center gap-6">
            <a
              href="https://github.com/zbouqalba"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition-colors dark:hover:text-blue-400"
            >
              GitHub
            </a>
            <span className="text-gray-400">•</span>
            <a
              href="#Contact"
              className="hover:text-blue-600 transition-colors dark:hover:text-blue-400"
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
