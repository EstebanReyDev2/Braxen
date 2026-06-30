"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import type { BlogPost } from "@/data/blog";
import FooterSection from "./sections/FooterSection";

interface BlogArticleProps {
  post: BlogPost;
}

function parseMarkdown(content: string): string {
  return content
    .split("\n")
    .map((line) => {
      if (line.startsWith("## ")) {
        return `<h2 class="text-2xl md:text-3xl font-display font-bold text-white mt-16 mb-6">${line.slice(3)}</h2>`;
      }
      if (line.startsWith("### ")) {
        return `<h3 class="text-xl font-display font-bold text-white mt-10 mb-4">${line.slice(4)}</h3>`;
      }
      if (line.startsWith("- ")) {
        return `<li class="text-gray-400 text-base leading-relaxed ml-4 mb-2 list-disc">${line.slice(2)}</li>`;
      }
      if (line.match(/^\d+\./)) {
        const text = line.replace(/^\d+\.\s*/, "");
        return `<li class="text-gray-400 text-base leading-relaxed ml-4 mb-2 list-decimal">${text}</li>`;
      }
      if (line.startsWith("**") && line.endsWith("**")) {
        const text = line.slice(2, -2);
        return `<p class="text-white font-bold text-base mt-6 mb-4">${text}</p>`;
      }
      if (line.startsWith("**")) {
        const match = line.match(/^\*\*(.+?)\*\*(.*)$/);
        if (match) {
          return `<p class="text-gray-400 text-base leading-relaxed mb-4"><strong class="text-white">${match[1]}</strong>${match[2]}</p>`;
        }
      }
      if (line.trim() === "") {
        return `<div class="h-4"></div>`;
      }
      return `<p class="text-gray-400 text-base leading-relaxed mb-4">${line}</p>`;
    })
    .join("\n");
}

export default function BlogArticle({ post }: BlogArticleProps) {
  const htmlContent = parseMarkdown(post.content);

  return (
    <>
    <article className="min-h-screen bg-black">
      {/* Hero image */}
      <div className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        {/* Back button */}
        <div className="absolute top-6 left-6 z-10">
          <Link
            href="/#blog"
            className="flex items-center gap-2 px-4 py-2 bg-black/60 backdrop-blur-sm border border-white/10 text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-brand-cyan/50 hover:text-brand-cyan transition-all"
          >
            <ArrowLeft size={14} />
            Volver
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 -mt-32 relative z-10 pb-32">
        {/* Category + meta */}
        <div className="flex items-center gap-4 mb-6">
          <span className="px-3 py-1 bg-brand-cyan/10 border border-brand-cyan/30 text-brand-cyan text-[10px] font-mono font-bold tracking-widest uppercase">
            {post.category}
          </span>
          <span className="text-gray-500 text-xs font-mono">{post.date}</span>
          <span className="text-gray-500 text-xs font-mono flex items-center gap-1">
            <Clock size={12} />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-display font-bold text-white leading-tight mb-10">
          {post.title}
        </h1>

        {/* Divider */}
        <div className="w-16 h-px bg-brand-cyan mb-10" />

        {/* Article body */}
        <div
          className="prose-braxen"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
    </article>

    <FooterSection />
    </>
  );
}
