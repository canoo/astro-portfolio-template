import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Typewriter from 'typewriter-effect/dist/core';
import { quotes } from '../lib/quotes';

export function AnimatedTypewriter() {
  const typewriterRef = useRef(null);

  useEffect(() => {
    if (!typewriterRef.current) return;

    const typewriter = new Typewriter(typewriterRef.current, {
      strings: quotes,
      autoStart: true,
      loop: true,
      delay: 50,
      deleteSpeed: 25,
    });

    return () => {
      // The library doesn't have a cleanup method, but this is good practice.
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
      className="relative z-10 flex items-center justify-center h-full"
    >
      <div className="max-w-3xl text-center p-4 sm:p-6 md:p-8">
        <h1
          ref={typewriterRef}
          className="text-4xl md:text-6xl font-bold min-h-[60px] sm:min-h-[100px] md:min-h-[120px]"
          aria-live="polite"
        ></h1>
      </div>
    </motion.div>
  );
}