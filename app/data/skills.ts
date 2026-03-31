export interface Skill {
    name: string;
    icon: string; // Ruta al icono en la carpeta public/skills
}

export const skills: Skill[] = [
    { name: 'React', icon: '/skills/react.svg' },
    { name: 'Angular', icon: '/skills/angular.svg' },
    { name: 'Node.js', icon: '/skills/nodedotjs.svg' },
    { name: 'MySQL', icon: '/skills/mysql.svg' },
    { name: 'Tailwind CSS', icon: '/skills/tailwindcss.svg' },
    { name: 'Git', icon: '/skills/git.svg' },
    { name: 'GitHub', icon: '/skills/github.svg' },
    { name: 'Bootstrap', icon: '/skills/bootstrap.svg' },
    { name: 'Springboot', icon: '/skills/springboot.svg' },
    // Añade o quita las habilidades que necesites
];