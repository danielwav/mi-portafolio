import Image from 'next/image';
import { ContactLinks } from '@/components/contact-links'; // 

export default function AboutPage() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center md:flex-row gap-12 md:gap-16">
                    {/* Foto de Perfil */}
                    <div className="flex-shrink-0">
                        <Image
                            src="/gatonegrodisc.jpg" // Asegúrate que el nombre coincida con tu archivo
                            alt="Foto de [mi whatsapp perfil]"
                            width={250}
                            height={250}
                            className="rounded-full border-4 border-accent shadow-xl"
                            priority // Carga esta imagen más rápido
                        />
                    </div>

                    {/* Texto "Sobre Mí" */}
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                            Sobre Mí
                        </h2>
                        <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
                            ¡Hola! Soy Daniel, un desarrollador web apasionado por la tecnología y el diseño.
                            Mi viaje en el mundo del código comenzó con una simple curiosidad y se ha convertido en una
                            carrera dedicada a crear aplicaciones web que no solo funcionen bien, sino que también ofrezcan una experiencia de usuario excepcional.
                        </p>
                        <p className="text-base md:text-lg text-muted-foreground mb-6 leading-relaxed">
                            Me especializo en el stack MERN (MongoDB, Express, React, Node.js), pero siempre estoy
                            aprendiendo y explorando nuevas tecnologías para construir soluciones robustas y escalables.
                            Cuando no estoy programando, me encontrarás aprendiendo sobre las últimas tendencias en IA o
                            contribuyendo a proyectos de código abierto.
                        </p>

                        {/* Botón para descargar CV */}
                        <a
                            href="/MICVPROFESIONAL.pdf" // Asegúrate de tener tu CV en la carpeta public
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-semibold text-white shadow-lg transition-all hover:bg-accent-hover hover:scale-105"
                        >
                            Descargar CV
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        </a>
                        <ContactLinks />
                    </div>
                </div>
            </div>
        </section>
    );
}