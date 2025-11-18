import React from 'react';

export function TypewriterEffect({ typewriterRef }) {
  return (
    <div className="relative z-10 flex items-center justify-center h-full">
      <div className="max-w-3xl text-center p-8">
        <h1
          ref={typewriterRef}
          className="text-4xl md:text-6xl font-bold min-h-[100px] md:min-h-[150px]"
          aria-live="polite"
        ></h1>
      </div>
    </div>
  );
}