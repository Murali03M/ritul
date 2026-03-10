import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const education = [
    {
      degree: "MSC in International Marketing and Business Development",
      school: "Skema Business School",
      location: "Paris, France",
      period: "Jan 2025 - Jul 2026"
    },
    {
      degree: "Bachelor of Technology - Electronics and Communication Engineering",
      school: "Aryabhatta Knowledge University",
      location: "Patna, India",
      period: "Jan 2017 - Dec 2020"
    }
  ];

  return (
    <section className="relative z-10 w-full h-full flex flex-col">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-ink tracking-tight">Education</h2>
      </div>

      <div className="flex-grow space-y-12">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`pb-12 ${index !== education.length - 1 ? 'border-b border-ash' : ''}`}
          >
            <div className="flex items-center gap-4 mb-3">
              <span className="text-xs font-bold tracking-widest text-ink uppercase bg-ash/50 px-2 py-1 rounded-sm">
                {edu.period}
              </span>
              <span className="text-xs font-semibold text-smoke uppercase tracking-wider">{edu.location}</span>
            </div>
            
            <h3 className="text-xl font-black text-ink mb-2 leading-tight">
              {edu.degree}
            </h3>
            <p className="font-semibold text-smoke">{edu.school}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
