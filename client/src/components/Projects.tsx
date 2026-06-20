// Removed unused imports

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Portfolio Website',
    description: 'A modern, futuristic personal portfolio website with cyberpunk aesthetic, smooth animations, and responsive design.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
  },
  {
    id: 2,
    title: 'Task Manager App',
    description: 'A full-featured task management application with real-time updates, user authentication, and beautiful UI.',
    technologies: ['React', 'Firebase', 'Material-UI', 'JavaScript'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
  },
  {
    id: 3,
    title: 'School Project System',
    description: 'A comprehensive system for managing school projects, assignments, and collaboration between students and teachers.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
  },
  {
    id: 4,
    title: 'Interactive Web App',
    description: 'An interactive web application with real-time data visualization, user interactions, and modern UI patterns.',
    technologies: ['React', 'D3.js', 'WebSocket', 'Tailwind CSS'],
    demoUrl: '#',
    githubUrl: 'https://github.com',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="card-glow hover-glow group fade-in-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold text-accent mb-2 group-hover:text-blue-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-foreground/70 text-sm leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-xs px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/30 font-mono"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons removed */}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl opacity-10 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-glow-lg mb-4">
            My <span className="text-accent">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent mx-auto rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
