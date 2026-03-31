import { ProjectCard } from '@/components/project-card';
import { projects } from '@/app/data/projects';

export default function ProjectsPage() {
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        Mis Proyectos
                    </h2>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Aquí puedes ver algunos de los trabajos en los que he estado recientemente, todos los proyectos fueron realizados para trabajos Universitarios. Cada uno es un desafío único que me ha permitido aprender y crecer.
                    </p>
                </div>

                {/* Grid de Proyectos */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}