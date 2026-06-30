"use client";

import React from "react";
import { Rocket, Layout, ShoppingBag, Database, ShieldCheck, Palette } from "lucide-react";
import { services } from "@/data/services";
import { StaggerChildren, StaggerItem } from "../AnimatedSection";

const iconMap: Record<string, React.ReactNode> = {
  Rocket: <Rocket className="w-6 h-6 text-brand-cyan" />,
  Layout: <Layout className="w-6 h-6 text-brand-cyan" />,
  ShoppingBag: <ShoppingBag className="w-6 h-6 text-brand-cyan" />,
  Database: <Database className="w-6 h-6 text-brand-cyan" />,
  Palette: <Palette className="w-6 h-6 text-brand-cyan" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-brand-cyan" />,
};

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="py-32 relative group/section"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 border-b border-white/10 pb-10">
          <div>
            <span className="text-brand-cyan font-mono text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-brand-cyan" />
              Servicios
            </span>
            <h2
              id="services-title"
              className="text-4xl md:text-6xl font-display font-bold text-white"
            >
              SOLUCIONES <span className="text-chrome">DIGITALES</span>
            </h2>
          </div>
        </div>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <StaggerItem key={index}>
              <article className="relative p-8 group overflow-hidden bg-white/[0.03] border border-white/10 hover:border-brand-cyan/50 transition-all duration-500 flex flex-col h-full gpu-boost">
                <div className="absolute top-0 right-0 p-3 opacity-20 group-hover:opacity-100 transition-opacity">
                  <span className="w-3 h-3 text-brand-cyan">+</span>
                </div>

                <div className="relative z-10 flex flex-col flex-grow">
                  <div className="mb-6 inline-flex items-center justify-center w-12 h-12 bg-black border border-white/10 group-hover:border-brand-cyan text-gray-300 group-hover:text-brand-cyan transition-colors duration-500">
                    {iconMap[service.iconName]}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 font-display tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed border-t border-white/5 pt-4 mt-auto">
                    {service.description}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
