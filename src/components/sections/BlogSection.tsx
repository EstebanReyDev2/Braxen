"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { posts } from "@/data/blog";
import { StaggerChildren, StaggerItem } from "../AnimatedSection";

export default function BlogSection() {
  return (
    <section
      id="blog"
      aria-labelledby="blog-title"
      className="py-32 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 border-b border-white/10 pb-10">
          <div>
            <span className="text-brand-cyan font-mono text-sm tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-brand-cyan" />
              Blog
            </span>
            <h2
              id="blog-title"
              className="text-4xl md:text-6xl font-display font-bold text-white"
            >
              CASOS DE <span className="text-chrome">ESTUDIO</span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-6 mt-8 md:mt-0">
            <p className="text-gray-400 max-w-md text-left md:text-right border-l md:border-l-0 md:border-r border-white/10 pl-6 md:pl-0 md:pr-6 text-sm leading-relaxed">
              Artículos sobre diseño, desarrollo y estrategia digital. Lo que
              aprendimos construyendo para otros, aplicado al tu negocio.
            </p>
          </div>
        </div>

        {/* Article cards */}
        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block h-full">
                <article className="group relative bg-white/[0.03] border border-white/5 hover:border-brand-cyan/30 transition-all duration-500 gpu-boost h-full flex flex-col overflow-hidden">
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Category pill */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-sm border border-white/10 text-brand-cyan text-[10px] font-mono font-bold tracking-widest uppercase">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-3 text-xs text-gray-500 font-mono mb-3">
                    <span>{post.date}</span>
                    <span className="text-white/20">•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-3 font-display tracking-wide group-hover:text-brand-cyan transition-colors duration-300 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white group-hover:text-brand-cyan transition-colors">
                    <span>Leer Más</span>
                    <ArrowUpRight
                      size={14}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10" />
              </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
