'use client';

import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <nav className="container mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4">
                {/* Logo / Nombre */}
                <Link href="/" className="flex items-center space-x-2">
                    <span className="font-bold text-xl text-foreground">DanielRdxD</span>
                </Link>

                {/* Enlaces de Navegación */}
                <div className="flex items-center space-x-6">
                    <Link
                        href="/about-me"
                        className="text-sm font-medium transition-colors hover:text-accent"
                    >
                        Sobre Mí
                    </Link>
                    <Link
                        href="/projects"
                        className="text-sm font-medium transition-colors hover:text-accent"
                    >
                        Proyectos
                    </Link>
                    <a
                        href="/#skills"
                        className="text-sm font-medium transition-colors hover:text-accent"
                    >
                        Habilidades
                    </a>
                    <Link
                        href="/#contact"
                        className="text-sm font-medium transition-colors hover:text-accent"
                    >
                        Contacto
                    </Link>
                    <ThemeToggle />
                </div>
            </nav>
        </header>
    );
}