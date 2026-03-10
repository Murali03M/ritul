import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Brand Analysis Project",
      brand: "Emirates",
      desc: "Analyzed consumer sentiment, brand perception, and competitor activity. Created on-brand visual reports and digital content assets to support marketing communication and campaign positioning.",
      tools: ["Brandwatch", "Brand24", "Visual Reporting"]
    },
    {
      title: "Consumer Research",
      brand: "Gen Z & French Cosmetics",
      desc: "Conducted qualitative consumer research to understand usage occasions, unmet needs, and benefit expectations. Synthesized insights into clear recommendations.",
      tools: ["Qualitative Research", "Brand Positioning"]
    },
    {
      title: "Competitive Strategy",
      brand: "Comintelli vs C5i",
      desc: "Analyzed competitor positioning and innovation trends in B2B SaaS environments. Supported a Go-to-Market strategy with visual slides.",
      tools: ["B2B SaaS Analysis", "GTM Strategy"]
    },
    {
      title: "Innovative Business Plan",
      brand: "Sportify",
      desc: "Developed an innovative business model and Go-to-Market strategy based on comprehensive market analysis.",
      tools: ["Business Strategy", "GTM"]
    },
    {
      title: "AR Marketing Campaign",
      brand: "LEGO",
      desc: "Designed and strategized an Augmented Reality marketing campaign tailored for engaging younger demographics mapping.",
      tools: ["Augmented Reality", "Campaign Planning"]
    }
  ];

  return (
    <section className="relative z-10 w-full">
      <div className="mb-12">
        <h2 className="text-3xl md:text-5xl font-black text-ink tracking-tight mb-4">Selected Work</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          let spanClass = "col-span-1";
          if (index === 0) spanClass = "col-span-1 md:col-span-2 lg:col-span-2 bg-ink text-white"; 

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group flex flex-col justify-between h-full min-h-[320px] p-8 transition-colors duration-300 ${spanClass} ${index !== 0 ? 'bg-surface border border-ash hover:border-ink' : ''}`}
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className={`text-xs font-bold tracking-widest uppercase border px-2 py-1 rounded-sm ${index === 0 ? 'border-white/20 text-white/70' : 'border-ash text-smoke group-hover:border-ink group-hover:text-ink transition-colors'}`}>
                    {project.brand}
                  </span>
                  <ArrowUpRight size={20} className={`${index === 0 ? 'text-white/30' : 'text-ash group-hover:text-ink transition-colors'}`} />
                </div>
                
                <h3 className={`text-2xl font-black tracking-tight mb-4 leading-snug ${index === 0 ? 'text-white' : 'text-ink'}`}>
                  {project.title}
                </h3>
                
                <p className={`font-medium leading-relaxed ${index === 0 ? 'text-white/80' : 'text-smoke'}`}>
                  {project.desc}
                </p>
              </div>
                
              <div className="mt-8 pt-6 border-t border-current opacity-30 flex flex-wrap gap-x-4 gap-y-2">
                {project.tools.map((tool, i) => (
                  <span key={i} className={`text-xs font-bold tracking-wide ${index === 0 ? 'text-white' : 'text-ink'}`}>
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
