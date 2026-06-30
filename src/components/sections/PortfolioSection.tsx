"use client";

import React, { useRef, memo } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";

interface PortfolioSectionProps {
  onOpenContact: (message?: string) => void;
}

export default function PortfolioSection({ onOpenContact }: PortfolioSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="portfolio-title"
      className="py-32 bg-black overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-32 border-b border-white/10 pb-10"
        >
          <div>
            <span className="text-brand-cyan font-mono text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-brand-cyan" />
              Trabajo Selecto
            </span>
            <h2
              id="portfolio-title"
              className="text-4xl md:text-6xl font-display font-bold text-white"
            >
              CASOS DE <span className="text-chrome">ESTUDIO</span>
            </h2>
          </div>
        </motion.div>

        <div className="space-y-40">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpenContact={onOpenContact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const ProjectCard = memo(function ProjectCard({
  project,
  index,
  onOpenContact,
}: {
  project: (typeof projects)[number];
  index: number;
  onOpenContact: (m: string) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-20% 0px -20% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      className={`relative flex flex-col md:flex-row gap-10 lg:gap-20 items-center group gpu-boost ${
        index % 2 === 1 ? "md:flex-row-reverse" : ""
      }`}
    >
      <div className="w-full md:w-7/12 relative">
        <div className="w-full relative aspect-[16/10] bg-[#050505] border border-white/10 hover:border-brand-cyan/50 transition-colors duration-300 overflow-hidden group/image">
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-brand-cyan/40 z-20" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-brand-cyan/40 z-20" />

          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover/image:scale-105 transition-transform duration-1000 ease-out"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover/image:opacity-20" />

          <div className="absolute inset-0 z-30 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-all duration-500 pointer-events-none">
            <div className="px-6 py-3 bg-black border border-brand-cyan/50 backdrop-blur-xl flex items-center gap-3 scale-90 group-hover/image:scale-100 transition-transform shadow-[0_0_30px_rgba(0,240,255,0.2)]">
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">
                {project.demoLink ? "Visitar Sitio" : "Solicitar Acceso"}
              </span>
              <ArrowUpRight className="text-brand-cyan w-4 h-4" />
            </div>
          </div>
        </div>

        <p className="text-center mt-4 text-white/50 font-mono text-[10px] uppercase tracking-widest group-hover/image:text-brand-cyan transition-colors duration-300">
          Desktop
        </p>

        {project.mobileImage && (
          <div
            className={`hidden md:flex flex-col items-center absolute -bottom-20 z-40 ${
              index % 2 === 0
                ? "left-[85.7%] -translate-x-1/2"
                : "left-[14.3%] -translate-x-1/2"
            }`}
          >
            <div className="w-[130px] sm:w-[155px] select-none group/phone cursor-pointer transition-transform duration-300 hover:scale-105">
              <div className="relative bg-[#0e0e0e] border-[3px] border-white/20 rounded-[22px] overflow-hidden aspect-[9/19] shadow-[0_30px_60px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.05)] transition-shadow duration-300 group-hover/phone:shadow-[0_30px_60px_rgba(0,0,0,0.9),0_0_0_1.5px_rgba(0,240,255,0.3)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-[7px] bg-[#0e0e0e] rounded-b-xl z-10" />
                <img
                  src={project.mobileImage}
                  alt={`${project.title} - Vista Mobile`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08] rounded-[19px]" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/phone:opacity-100 transition-opacity duration-300 bg-black/40 z-20">
                  <span className="text-[8px] font-bold text-white uppercase tracking-widest px-3 py-1.5 bg-black/80 border border-brand-cyan/50 rounded-sm">
                    {project.demoLink ? "Visitar Sitio" : "Ver Móvil"}
                  </span>
                </div>
              </div>
            </div>
            <p className="text-center mt-4 text-white/50 font-mono text-[10px] uppercase tracking-widest peer-hover:text-brand-cyan transition-colors duration-300">
              Mobile
            </p>
          </div>
        )}
      </div>

      <div className="w-full md:w-5/12 flex flex-col justify-center">
        <div
          className={`flex flex-col items-start transition-all duration-1000 ${
            isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <span className="text-brand-cyan font-mono text-[10px] tracking-widest uppercase mb-4 flex items-center gap-2">
            <span className="w-6 h-px bg-brand-cyan" />
            {project.category}
          </span>

          <h3 className="text-4xl lg:text-5xl font-display font-bold mb-5 text-white leading-none uppercase">
            {project.title}
          </h3>

          <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-8 border-l border-white/10 pl-4">
            {project.description}
          </p>

          <div className="flex items-center gap-4 w-full">
            {project.demoLink ? (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] py-4 px-6 hover:bg-brand-cyan transition-colors flex items-center justify-center gap-2 group/btn"
              >
                Explorar Caso{" "}
                <ArrowUpRight
                  size={14}
                  className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                />
              </a>
            ) : (
              <button
                onClick={() =>
                  onOpenContact(
                    `Hola, me interesa saber más sobre "${project.title}".`
                  )
                }
                className="w-full bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] py-4 px-6 hover:bg-brand-cyan transition-colors flex items-center justify-center gap-2 group/btn"
              >
                Solicitar Acceso{" "}
                <ArrowUpRight
                  size={14}
                  className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});
