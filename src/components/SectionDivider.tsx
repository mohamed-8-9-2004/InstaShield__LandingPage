import React from 'react';

export function SectionDivider() {
  return (
    <div className="relative w-full h-px my-8">
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-teal-500/50 shadow-[0_0_10px_rgba(20,184,166,0.5)]" />
    </div>
  );
}
