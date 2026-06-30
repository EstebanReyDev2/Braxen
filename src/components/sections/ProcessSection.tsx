"use client";

import React from "react";
import { FadeInSection } from "../AnimatedSection";

const steps = [
  {
    id: "01",
    title: "Análisis & Estrategia",
    description:
      "Analizamos tu modelo de negocio. Definimos la tecnología ideal y trazamos la ruta exacta para convertir visitas en clientes reales.",
  },
  {
    id: "02",
    title: "Diseño & Visualización",
    description:
      "Nada de imaginar, lo ves antes de construirlo. Diseñamos una maqueta idéntica al resultado final para que valides la estética antes de programar.",
  },
  {
    id: "03",
    title: "Desarrollo e Ingeniería",
    description:
      "Programación limpia y robusta. Construimos el sitio pieza por pieza asegurando que sea rápido, seguro y funcione perfecto en todos los dispositivos.",
  },
  {
    id: "04",
    title: "Lanzamiento & Éxito",
    description:
      "Publicación oficial sin fricción. Configuramos tu presencia en Google y te entregamos el control total para que tu negocio empiece a operar.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="py-32 bg-black border-y border-white/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.05] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <FadeInSection>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24">
            <div>
              <span className="text-brand-cyan font-mono text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-brand-cyan" />
                Metodología
              </span>
              <h2 className="text-4xl md:text-6xl font-display font-bold text-white">
                EL PROCESO <span className="text-chrome">BRAXEN</span>
              </h2>
            </div>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-4 relative">
          {steps.map((step, index) => (
            <FadeInSection key={step.id} delay={index * 0.1}>
              <div className="group relative pt-12 lg:pt-16 pb-8 px-4 lg:px-6 border-l border-white/5 lg:border-l-0 lg:first:pl-0">
                <div className="hidden lg:block absolute top-0 left-0 w-full h-px bg-white/10" />
                <div className="hidden lg:block absolute top-0 left-0 w-full h-px bg-brand-cyan origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700 ease-in-out" />

                <div className="lg:hidden absolute top-0 left-0 w-px h-full bg-white/10" />
                <div className="lg:hidden absolute top-0 left-0 w-px h-full bg-brand-cyan origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-700 ease-in-out" />

                <div className="absolute top-0 left-0 lg:left-0 -translate-x-1/2 -translate-y-1/2 lg:-translate-y-1/2 w-4 h-4 bg-black border border-white/30 rounded-full z-10 group-hover:border-brand-cyan transition-colors duration-500">
                  <div className="absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-brand-cyan opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_8px_#00f0ff]" />
                </div>

                <div className="relative z-10">
                  <span className="absolute -top-6 -right-2 text-7xl font-display font-bold text-white/5 group-hover:text-brand-cyan/5 transition-colors duration-500 select-none pointer-events-none">
                    {step.id}
                  </span>
                  <h3 className="text-xl text-white font-bold mb-4 group-hover:text-brand-cyan transition-colors duration-300 font-display tracking-wide">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {step.description}
                  </p>
                </div>

                <div className="absolute inset-0 bg-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}
