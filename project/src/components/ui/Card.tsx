import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', glass = false, hover = false, onClick }: CardProps) {
  const base = 'rounded-2xl border transition-all duration-200';
  const glassStyle = glass
    ? 'bg-white/5 border-white/10 backdrop-blur-md'
    : 'bg-slate-800/60 border-slate-700/50';
  const hoverStyle = hover ? 'hover:border-blue-500/40 hover:bg-slate-800/80 cursor-pointer hover:-translate-y-0.5' : '';

  return (
    <div className={`${base} ${glassStyle} ${hoverStyle} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}
