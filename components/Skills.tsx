import React from 'react';
import { Cpu, Code2, Database, Palette } from 'lucide-react';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Code2 className="w-6 h-6 text-blue-400" />,
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Redux', 'Vue.js']
    },
    {
      title: 'Backend',
      icon: <Database className="w-6 h-6 text-green-400" />,
      skills: ['Node.js', 'PostgreSQL', 'GraphQL', 'Firebase', 'Python', 'Redis']
    },
    {
      title: 'Design',
      icon: <Palette className="w-6 h-6 text-pink-400" />,
      skills: ['Figma', 'UI/UX Principles', 'Motion Design', 'Adobe XD']
    },
    {
      title: 'AI & Tools',
      icon: <Cpu className="w-6 h-6 text-purple-400" />,
      skills: ['Gemini API', 'OpenAI', 'Git', 'Docker', 'AWS', 'Jest']
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Tools and technologies I leverage to bring creative visions to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-slate-900/80 backdrop-blur-sm border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-slate-800 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-slate-300">
                    <span className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;