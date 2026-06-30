"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/data/faq";

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-black relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 flex flex-col items-center">
          <span className="text-brand-cyan font-mono text-sm tracking-widest uppercase mb-2 block">
            Dudas Frecuentes
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white">
            PREGUNTAS <span className="text-chrome">CLAVE</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 bg-white/[0.03] hover:border-brand-cyan/50 transition-colors duration-300"
            >
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
                className="flex justify-between items-center w-full p-6 text-left focus:outline-none"
                aria-expanded={activeIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span
                  className={`text-lg md:text-xl font-display font-medium transition-colors ${
                    activeIndex === index
                      ? "text-brand-cyan"
                      : "text-white"
                  }`}
                >
                  {faq.question}
                </span>
                <span className="ml-4 text-brand-cyan">
                  {activeIndex === index ? (
                    <Minus size={20} />
                  ) : (
                    <Plus size={20} />
                  )}
                </span>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden origin-top"
                  >
                    <div className="p-6 pt-0 text-gray-400 font-light leading-relaxed border-t border-white/5 mx-6 mt-2">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
