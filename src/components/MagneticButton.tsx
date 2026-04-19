"use client";

import React, { useRef } from 'react';
import { motion, useSpring, useMotionValue, HTMLMotionProps } from 'framer-motion';

interface MagneticButtonProps extends Omit<HTMLMotionProps<"button"> & HTMLMotionProps<"a">, "ref"> {
  children: React.ReactNode;
  href?: string;
}

export default function MagneticButton({ children, className, onClick, href, ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring config for elastic, restrained feel
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 }; 
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    const pullFactor = 0.35; 
    const maxDisplacement = 20;
    
    const targetX = Math.max(-maxDisplacement, Math.min(maxDisplacement, distanceX * pullFactor));
    const targetY = Math.max(-maxDisplacement, Math.min(maxDisplacement, distanceY * pullFactor));
    
    x.set(targetX);
    y.set(targetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseProps = {
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: { x: xSpring, y: ySpring },
    whileHover: { scale: 1.05 },
    transition: { type: "spring" as const, stiffness: 400, damping: 10 },
    ...props,
  };

  if (href) {
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        onClick={onClick as React.MouseEventHandler<HTMLAnchorElement>}
        {...baseProps}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
      {...baseProps}
    >
      {children}
    </motion.button>
  );
}
