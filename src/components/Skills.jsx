import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const categories = [
    {
      title: "Core Competencies",
      items: ["Market & Competitive Analysis", "B2B Marketing", "Stakeholder Communication", "SEO", "Content Strategy", "Client Presentation", "Brand Innovation", "Data Analysis", "KPI Tracking & Reporting", "Campaign Planning"]
    },
    {
      title: "Tools & Software",
      items: ["Google Suite", "Semrush (Basic)", "Advanced Excel", "PowerPoint", "CapCut", "Brandwatch", "Wix"]
    },
    {
      title: "AI Tools",
      items: ["ChatGPT", "Notion AI", "Canva", "Pixverse.AI", "Photoshop (Basic)"]
    }
  ];

  return (
    <section className="relative z-10 w-full h-full flex flex-col pl-0 lg:pl-16">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-ink tracking-tight">Skills & Expertise</h2>
      </div>

      <div className="flex-grow space-y-12">
        {categories.map((cat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <h3 className="text-sm font-bold tracking-widest text-ink uppercase mb-6">{cat.title}</h3>
            
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item, i) => (
                <span key={i} className="text-sm font-medium px-4 py-2 border border-ash rounded-full text-smoke hover:border-ink hover:text-ink transition-colors cursor-default bg-white">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Minimal Details */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-12 border-t border-ash"
        >
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-xs font-bold tracking-widest text-ink uppercase mb-3">Certifications</h3>
              <ul className="space-y-2 text-sm text-smoke font-medium">
                <li>Meta Digital Marketing</li>
                <li>Brand Strategy SPJIMR</li>
                <li>Semrush SEO</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold tracking-widest text-ink uppercase mb-3">Languages</h3>
              <ul className="space-y-2 text-sm text-smoke font-medium">
                <li>English <span className="text-ink text-xs uppercase tracking-wider ml-1">(Fluent)</span></li>
                <li>French <span className="text-ink text-xs uppercase tracking-wider ml-1">(B1)</span></li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
