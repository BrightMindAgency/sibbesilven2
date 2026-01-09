import React from 'react';
import { Project } from '../types';
import { ExternalLink, Github, Layers } from 'lucide-react';

const projects: Project[] = [
  {
    id: '1',
    title: 'Nebula Dashboard',
    description: 'A comprehensive analytics dashboard for SaaS companies featuring real-time data visualization, user management, and automated reporting systems.',
    techStack: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://picsum.photos/600/400?random=1',
    demoUrl: '#',
    repoUrl: '#'
  },
  {
    id: '2',
    title: 'Chronos AI',
    description: 'Smart time-tracking application that uses machine learning to categorize productivity patterns and suggest schedule optimizations.',
    techStack: ['Next.js', 'TensorFlow.js', 'Tailwind', 'Firebase'],
    imageUrl: 'https://picsum.photos/600/400?random=2',
    demoUrl: '#',
    repoUrl: '#'
  },
  {
    id: '3',
    title: 'Aether UI',
    description: 'An open-source React component library focused on accessibility and dark-mode first design principles.',
    techStack: ['React', 'TypeScript', 'Storybook', 'Rollup'],
    imageUrl: 'https://picsum.photos/600/400?random=3',
    demoUrl: '#',
    repoUrl: '#'
  }
];

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-900/50 relative">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
            <Layers className="text-primary-500" />
            Selected Projects
          </h2>
          <p className="text-slate-400 max-w-2xl">
            A curated selection of my recent work, ranging from complex web applications to open-source contributions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className="group bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-primary-500/50 hover:shadow-2xl hover:shadow-primary-500/10 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-100 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    {project.repoUrl && (
                      <a href={project.repoUrl} className="text-slate-400 hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.demoUrl && (
                      <a href={project.demoUrl} className="text-slate-400 hover:text-white transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="text-slate-400 text-sm mb-6 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-2 py-1 text-xs font-medium bg-slate-800 text-slate-300 rounded border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;