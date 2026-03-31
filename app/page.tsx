import Link from 'next/link';
import { SkillsSection } from '@/components/skills-section';
import { ContactSection } from '@/components/contact-section';

export default function Home() {
  return (
    <>
    <section id="home" className="flex min-h-screen items-center justify-center">
      <div className="text-center px-4">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Hola, soy <span className="text-accent">Daniel</span>
        </h1>
        <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
          Desarrollador Web Full Stack, apasionado por construir experiencias digitales elegantes y funcionales.
        </p>

        
        <div className="space-x-4">
          <Link
            href="#projects"
            className="inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white shadow-lg transition-all hover:bg-accent-hover hover:scale-105"
          >
            Ver mis proyectos
          </Link>
          <Link
            href="#contact"
            className="inline-block rounded-lg border border-border px-6 py-3 font-semibold text-foreground transition-all hover:bg-accent hover:text-white hover:scale-105"
          >
            Contactar
          </Link>
        </div>
      </div>
      
    </section>
    <SkillsSection />
    <ContactSection />
    </>
  );
}