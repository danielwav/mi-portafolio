export interface Project {
    title: string;
    description: string;
    imageUrl: string;
    techStack: string[];
    liveUrl: string;
    githubUrl: string;
}

export const projects: Project[] = [
    {
        title: 'E-Commerce Moderno',
        description: 'Una tienda online completa con carrito de compras, pasarela de pago y panel de administración, construida con MERN stack.',
        imageUrl: '/projects/gatonegro2.jpg', // <-- ¡Añade esta imagen a la carpeta public/projects!
        techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        liveUrl: 'https://live-demo-url.com',
        githubUrl: 'https://github.com/TU_USUARIO/repo-ecommerce',
    },
    {
        title: 'App del Clima',
        description: 'Una aplicación web para consultar el clima en tiempo real de cualquier ciudad, con pronósticos de 5 días e interfaz geolocalizada.',
        imageUrl: '/projects/gatonegroflor.jpg', // <-- ¡Añade esta imagen a la carpeta public/projects!
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'API REST'],
        liveUrl: 'https://live-demo-url.com',
        githubUrl: 'https://github.com/TU_USUARIO/repo-weather',
    },
    // Añade más proyectos aquí...
];