'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className={`fixed top-0 z-50 w-full transition-colors duration-300 ${isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
            <div className="flex items-center justify-between px-4 py-4 md:px-12">
                <div className="flex items-center gap-8">
                    <Link href="/">
                        <h1 className="text-2xl font-bold text-[#E50914] tracking-wider uppercase cursor-pointer hover:text-[#f40612] transition-colors md:text-3xl">
                            Ziyad
                        </h1>
                    </Link>

                    {/* Navigation desktop */}
                    <nav className="hidden items-center space-x-5 text-sm md:flex">
                        <Link
                            href="/"
                            className="text-zinc-50 font-medium transition-colors hover:text-zinc-300"
                        >
                            Accueil
                        </Link>
                        <Link
                            href="#about"
                            className="text-zinc-200 transition-colors hover:text-zinc-50 hover:font-medium"
                        >
                            À propos
                        </Link>
                        <Link
                            href="#skills"
                            className="text-zinc-200 transition-colors hover:text-zinc-50 hover:font-medium"
                        >
                            Compétences
                        </Link>
                         <Link
                            href="#formation"
                            className="text-zinc-200 transition-colors hover:text-zinc-50 hover:font-medium"
                        >
                            Formation
                        </Link>
                        <Link
                            href="/projets"
                            className="text-zinc-200 transition-colors hover:text-zinc-50 hover:font-medium"
                        >
                            Projets
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-6">
                    <div className="hidden md:flex items-center gap-6 text-white">
                        <button aria-label="Recherche">
                            <svg className="w-5 h-5 cursor-pointer hover:text-zinc-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        <Link href="/contact" className="hover:text-zinc-300 transition-colors text-sm">
                            Contact
                        </Link>
                         <button aria-label="Notifications">
                            <svg className="w-5 h-5 cursor-pointer hover:text-zinc-300 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                            </svg>
                        </button>
                        <a href="https://github.com/zbouqalba" target="_blank" rel="noopener noreferrer">
                             <div className="w-8 h-8 bg-zinc-800 rounded flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-white transition-all overflow-hidden relative">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </a>
                    </div>

                    {/* Bouton menu mobile */}
                    <button
                        onClick={toggleMobileMenu}
                        className="inline-flex items-center justify-center rounded-md p-2 text-white hover:bg-white/10 focus:outline-none md:hidden"
                        aria-label="Ouvrir le menu"
                    >
                        <svg
                            className={`h-6 w-6 transform transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-90' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Menu mobile déroulant */}
            <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen
                ? 'max-h-96 opacity-100'
                : 'max-h-0 opacity-0 overflow-hidden'
                }`}>
                <div className="bg-black/95 border-b border-zinc-800">
                    <div className="space-y-1 px-4 py-4 text-center">
                        <Link
                            href="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            Accueil
                        </Link>
                        <Link
                            href="#about"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            À propos
                        </Link>
                        <Link
                            href="#skills"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            Compétences
                        </Link>
                         <Link
                            href="#formation"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            Formation
                        </Link>
                        <Link
                            href="/projets"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            Projets
                        </Link>
                        <Link
                            href="/contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            Contact
                        </Link>
                        <Link
                            href="https://github.com/zbouqalba"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-white"
                        >
                            GitHub
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}