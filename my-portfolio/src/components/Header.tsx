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
        <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-black/30' : 'bg-transparent'}`}>
            <div className="flex items-center justify-between px-6 py-4 md:px-12">
                {/* Logo */}
                <Link href="/">
                    <h1 className="text-xl font-bold text-[#dc2626] tracking-[0.25em] uppercase cursor-pointer hover:text-[#ef4444] transition-colors md:text-2xl"
                        style={{ fontFamily: "'Poppins', sans-serif" }}>
                        BOUQALBA
                    </h1>
                </Link>

                {/* Navigation desktop - centered */}
                <nav className="hidden items-center space-x-8 text-sm md:flex absolute left-1/2 transform -translate-x-1/2">
                    <Link
                        href="/"
                        className="text-white font-medium transition-colors hover:text-[#dc2626] relative group"
                    >
                        Accueil
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#dc2626] transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link
                        href="#about"
                        className="text-zinc-300 transition-colors hover:text-[#dc2626] relative group"
                    >
                        À propos
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#dc2626] transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link
                        href="#skills"
                        className="text-zinc-300 transition-colors hover:text-[#dc2626] relative group"
                    >
                        Compétences
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#dc2626] transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link
                        href="/projets"
                        className="text-zinc-300 transition-colors hover:text-[#dc2626] relative group"
                    >
                        Projets
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#dc2626] transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    {/* CTA Button Desktop */}
                    <Link
                        href="/contact"
                        className="hidden md:inline-flex items-center px-6 py-2 border-2 border-[#dc2626] text-white text-sm font-semibold rounded-full hover:bg-[#dc2626] hover:text-white transition-all duration-300"
                    >
                        Contact
                    </Link>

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
                <div className="bg-black/95 backdrop-blur-md border-b border-zinc-800/50">
                    <div className="space-y-1 px-4 py-4 text-center">
                        <Link
                            href="/"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-[#dc2626]"
                        >
                            Accueil
                        </Link>
                        <Link
                            href="#about"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-[#dc2626]"
                        >
                            À propos
                        </Link>
                        <Link
                            href="#skills"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-[#dc2626]"
                        >
                            Compétences
                        </Link>
                        <Link
                            href="/projets"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-300 hover:bg-white/10 hover:text-[#dc2626]"
                        >
                            Projets
                        </Link>
                        <Link
                            href="/contact"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block rounded-md px-3 py-2 text-base font-semibold text-[#dc2626] hover:bg-[#dc2626]/10"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
}