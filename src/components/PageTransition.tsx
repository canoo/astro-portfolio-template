import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Typewriter from 'typewriter-effect/dist/core';
import { quotes } from '../lib/quotes';

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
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
      // Although the core library doesn't have a .stop() or .destroy(),
      // this cleanup is good practice for more complex effects.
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
    >
      {/* Pass the ref to the child component */}
      {React.cloneElement(children as React.ReactElement, { typewriterRef })}
    </motion.div>
  );
}