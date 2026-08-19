import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold' | 'outline' | 'white';
  children: React.ReactNode;
  isMagnetic?: boolean;
}

export function Button({ variant = 'primary', children, className = '', isMagnetic = true, ...props }: ButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isMagnetic || !ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  let btnClass = "";
  if (variant === 'primary') {
    btnClass = "bg-[#111111] text-white hover:bg-black border border-[#111111]";
  } else if (variant === 'secondary') {
    btnClass = "bg-[#FAFAFA] text-[#111111] hover:bg-[#F0F0F0] border border-[#ECECEC]";
  } else if (variant === 'gold') {
    btnClass = "bg-[#C8A45C] text-white hover:bg-[#B8944C] border border-[#C8A45C]";
  } else if (variant === 'outline') {
    btnClass = "bg-transparent text-[#111111] border border-[#111111] hover:bg-[#111111] hover:text-white";
  } else if (variant === 'white') {
    btnClass = "bg-white text-[#111111] hover:bg-[#FAFAFA] border border-white hover:border-[#ECECEC]";
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={isMagnetic ? { x: position.x, y: position.y } : {}}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`px-8 py-3.5 rounded-full font-button text-xs tracking-widest uppercase transition-all duration-300 font-medium cursor-pointer select-none active:scale-[0.98] ${btnClass} ${className}`}
      {...(props as any)}
    >
      <span className="relative z-10 block">{children}</span>
    </motion.button>
  );
}
