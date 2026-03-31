import Image from 'next/image';
import { skills } from '@/app/data/skills';

export function SkillsSection() {
    return (
        <section id="skills" className="py-16 md:py-24 bg-muted/50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Mis Habilidades
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Tecnologías y herramientas con las que trabajo diariamente para construir soluciones web modernas y eficientes.
                    </p>
                </div>

                {/* Grid de Habilidades */}
                <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
                    {skills.map((skill) => (
                        <div
                            key={skill.name}
                            className="group flex flex-col items-center justify-center p-6 rounded-xl transition-all duration-300 cursor-pointer bg-gray-100 dark:bg-gray-800 hover:bg-accent hover:shadow-xl hover:scale-110"
                        >
                            <Image
                                src={skill.icon}
                                alt={`Logo de ${skill.name}`}
                                width={48}
                                height={48}
                                // La magia sucede aquí:
                                className="mb-3 transition-all duration-300 group-hover:rotate-12 group-hover:brightness-0 group-hover:invert"
                            />
                            <span className="text-sm font-medium text-center transition-colors group-hover:text-white">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}