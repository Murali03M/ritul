import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: "BOSCH",
      role: "Business & Marketing Strategy",
      period: "Jan 2024 - Dec 2024",
      project: "BMW Project",
      points: [
        "Analyzed market trends, campaigns, customer expectations, and competitive positioning across global markets to support product positioning.",
        "Conducted structured data analysis to identify performance gaps and opportunities relevant to product development and scalability.",
        "Presented actionable insights to stakeholders via structured reports and presentations.",
        "Enhanced reporting clarity and stakeholder alignment by streamlining cross-team processes, resulting in a reduction of processing time by 25%."
      ]
    },
    {
      company: "Business & Marketing Analyst",
      role: "Product Growth Trainee",
      period: "Jan 2021 - Dec 2023",
      project: "Ford Project & Volvo Project",
      points: [
        "Supported B2B marketing and commercial initiatives by analyzing product performance, customer behavior, and campaign results.",
        "Contributed to the development of value propositions and sales support materials to enhance internal alignment.",
        "Collaborated closely with marketing, sales, and operations teams, strengthening cross-functional team collaboration.",
        "Played a key role in initiatives that boosted customer satisfaction by 12%."
      ]
    }
  ];

  return (
    <section className="relative z-10 w-full">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-ink tracking-tight mb-4">Experience</h2>
        <p className="text-smoke text-lg font-medium">Driving business growth through analytical strategy.</p>
      </div>

      <div className="max-w-4xl">
        <div className="space-y-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative flex flex-col md:flex-row gap-6 md:gap-16 group"
            >
              {/* Left Column: Meta Info */}
              <div className="w-full md:w-1/3 shrink-0">
                <div className="sticky top-24">
                  <h3 className="text-2xl font-black text-ink tracking-tight mb-2">{exp.role}</h3>
                  <div className="flex items-center gap-3 mb-3">
                    <p className="text-ink font-semibold">{exp.company}</p>
                    {exp.project && (
                       <p className="text-xs text-smoke font-bold tracking-widest uppercase border border-ash px-2 py-0.5 rounded-sm">{exp.project}</p>
                    )}
                  </div>
                  <div className="text-sm font-medium text-smoke">
                    {exp.period}
                  </div>
                </div>
              </div>

              {/* Right Column: Content */}
              <div className="w-full md:w-2/3">
                <ul className="space-y-4">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-4">
                      {/* Geometric square bullet */}
                      <span className="mt-2 w-1.5 h-1.5 bg-ink shrink-0 mr-1.5"></span>
                      <span className="text-smoke leading-relaxed font-medium">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
