"use client";

import React from "react";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { StaggerChildren, StaggerItem } from "../AnimatedSection";

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="py-32 bg-black relative overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-cyan/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 border-b border-white/10 pb-10">
          <div>
            <span className="text-brand-cyan font-mono text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-brand-cyan" />
              Testimonios
            </span>
            <h2
              id="testimonials-title"
              className="text-4xl md:text-6xl font-display font-bold text-white"
            >
              LO QUE DICEN{" "}
              <span className="text-chrome">NUESTROS CLIENTES</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-6 mt-8 md:mt-0">
            <Quote
              className="w-12 h-12 text-white/10 animate-pulse"
              strokeWidth={1}
            />
            <p className="text-gray-400 max-w-md text-left md:text-right border-l md:border-l-0 md:border-r border-white/10 pl-6 md:pl-0 md:pr-6 text-sm leading-relaxed">
              Resultados que hablan por sí mismos. Cada proyecto es una historia
              de crecimiento medible.
            </p>
          </div>
        </div>

        {/* Testimonial cards */}
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index}>
              <article className="relative group bg-white/[0.03] border border-white/5 p-8 hover:border-brand-cyan/30 transition-all duration-500 gpu-boost h-full flex flex-col">
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-brand-cyan transition-colors duration-500" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-brand-cyan transition-colors duration-500" />

                {/* Quote mark */}
                <div className="mb-6">
                  <Quote
                    className="w-8 h-8 text-brand-cyan/30 group-hover:text-brand-cyan/60 transition-colors duration-500"
                    strokeWidth={1.5}
                  />
                </div>

                {/* Quote text */}
                <blockquote className="text-gray-300 text-sm leading-relaxed mb-8 flex-grow font-light italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Result badge */}
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-mono font-bold tracking-wider">
                    {testimonial.result}
                  </span>
                </div>

                {/* Author */}
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  {/* Avatar with initials */}
                  <div className="w-12 h-12 bg-brand-cyan/10 border border-brand-cyan/30 flex items-center justify-center shrink-0">
                    <span className="text-brand-cyan font-display font-bold text-sm">
                      {testimonial.avatar}
                    </span>
                  </div>

                  <div>
                    <div className="text-white font-bold text-sm font-display tracking-wide">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-500 text-xs font-mono">
                      {testimonial.role} — {testimonial.company}
                    </div>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
