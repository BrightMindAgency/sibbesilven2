import React from 'react';
import { ArrowRight, Github, Twitter, Linkedin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-sm font-medium">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Available for new opportunities
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Building digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">
              experiences
            </span> that matter.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-lg leading-relaxed">
            I'm <strong className="text-slate-100">Sibbesilven</strong>, a Senior Frontend Engineer specializing in scalable React applications, intuitive UI/UX, and generative AI integrations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#projects"
              className="inline-flex items-center justify-center px-8 py-3 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-medium transition-all duration-300 shadow-lg shadow-primary-500/25 group"
            >
              View Work
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-medium transition-all duration-300 border border-slate-700"
            >
              Contact Me
            </a>
          </div>

          <div className="flex items-center gap-6 pt-4 text-slate-500">
            <a href="#" className="hover:text-primary-400 transition-colors"><Github className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Linkedin className="w-6 h-6" /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Twitter className="w-6 h-6" /></a>
          </div>
        </div>

        <div className="relative hidden lg:block">
           <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-purple-600 rounded-2xl rotate-6 opacity-20 blur-lg"></div>
              <img 
                src="https://picsum.photos/800/800?grayscale" 
                alt="Sibbesilven Profile" 
                className="relative rounded-2xl shadow-2xl border border-slate-700/50 object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
              />
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;