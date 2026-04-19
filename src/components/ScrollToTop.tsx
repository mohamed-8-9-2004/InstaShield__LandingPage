"use client";

import React from 'react';

interface ScrollToTopProps {
  show: boolean;
}

export function ScrollToTop({ show }: ScrollToTopProps) {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`
        fixed bottom-8 right-8 z-50 p-4 rounded-full bg-teal-500 text-white shadow-2xl shadow-teal-500/20
        transition-all duration-500 transform
        ${show ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}
        hover:scale-110 active:scale-95 group
      `}
      aria-label="Scroll to top"
    >
      <i className="fa-solid fa-arrow-up transition-transform group-hover:-translate-y-1"></i>
    </button>
  );
}
