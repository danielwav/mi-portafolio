'use client';

import { ContactLinks } from './contact-links';
import { useState, useEffect } from 'react';

export function Footer() {
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="border-t border-border bg-muted/50 py-12 mt-16">
            <div className="container mx-auto px-4 text-center">
                {/* Redes Sociales */}
                <div className="flex justify-center mb-6">
                    <ContactLinks />
                </div>

                {/* Copyright */}
                <p className="text-muted-foreground text-sm">
                    © {new Date().getFullYear()} DanielRdxD. Todos los derechos reservados.
                </p>
            </div>

            {/* Botón de Volver Arriba */}
            {showBackToTop && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 p-3 rounded-full bg-accent text-white shadow-lg transition-all duration-300 hover:bg-accent-hover hover:scale-110 z-50"
                    aria-label="Volver arriba"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                </button>
            )}
        </footer>
    );
}