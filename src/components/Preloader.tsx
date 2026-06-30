"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

const TARGET_TEXT = "BRAXEN";
const POSSIBLE_CHARS = "ABCXYZ012&%$";

export default function Preloader({ onComplete }: PreloaderProps) {
  const progressBarRef = useRef<HTMLDivElement>(null);
  const percentageTextRef = useRef<HTMLSpanElement>(null);
  const scrambleTextRef = useRef<HTMLHeadingElement>(null);
  const frameId = useRef<number | null>(null);
  const lastTextUpdate = useRef<number>(0);

  useEffect(() => {
    const duration = 1000;
    const startTime = Date.now();

    const updateDOM = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const rawProgress = Math.min((elapsed / duration) * 100, 100);
      const easeProgress =
        100 * (1 - Math.pow(1 - rawProgress / 100, 3));

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${easeProgress / 100})`;
      }

      if (now - lastTextUpdate.current > 64) {
        lastTextUpdate.current = now;

        if (percentageTextRef.current) {
          percentageTextRef.current.innerText = `${Math.floor(easeProgress)}%`;
        }

        if (scrambleTextRef.current) {
          const textProgress = Math.min(easeProgress / 90, 1);
          const revealCount = Math.floor(textProgress * TARGET_TEXT.length);
          const scrambled = TARGET_TEXT.split("")
            .map((char, index) => {
              if (index < revealCount) return char;
              return POSSIBLE_CHARS[
                Math.floor(Math.random() * POSSIBLE_CHARS.length)
              ];
            })
            .join("");
          scrambleTextRef.current.innerText = scrambled;
        }
      }

      if (elapsed < duration) {
        frameId.current = requestAnimationFrame(updateDOM);
      } else {
        if (scrambleTextRef.current)
          scrambleTextRef.current.innerText = TARGET_TEXT;
        setTimeout(onComplete, 200);
      }
    };

    frameId.current = requestAnimationFrame(updateDOM);
    return () => {
      if (frameId.current) cancelAnimationFrame(frameId.current);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black cursor-wait"
    >
      <div className="relative z-10 w-full max-w-sm flex flex-col items-center p-8">
        <h1
          ref={scrambleTextRef}
          className="text-5xl md:text-7xl font-display font-black text-white tracking-tighter mb-4 h-20 flex items-center"
        >
          _ _ _ _ _ _
        </h1>

        <span
          ref={percentageTextRef}
          className="font-mono text-brand-cyan text-sm mb-8"
        >
          0%
        </span>

        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
          <div
            ref={progressBarRef}
            className="absolute top-0 left-0 w-full h-full bg-brand-cyan origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <p className="mt-8 font-mono text-[10px] text-gray-500 uppercase tracking-[0.3em] animate-pulse">
          System Loading...
        </p>
      </div>
    </motion.div>
  );
}
