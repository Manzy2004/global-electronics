import React from 'react';
import { Globe } from './Icons';

interface LogoProps {
  onClick?: () => void;
  inverted?: boolean;
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ onClick, inverted = false, className = '' }) => {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand text-white shadow-[0_14px_28px_-16px_rgba(229,9,20,0.95)]">
        <Globe className="h-5 w-5" />
      </span>
      <span className="min-w-0 leading-none">
        <span
          className={`block font-display text-[14px] font-extrabold uppercase tracking-[-0.01em] sm:text-[15px] ${
            inverted ? 'text-white' : 'text-body'
          }`}
        >
          Global <span className="text-brand">Electronics</span>
        </span>
        <span
          className={`mt-1 block text-[7px] font-bold uppercase tracking-[0.28em] sm:tracking-[0.32em] ${
            inverted ? 'text-white/45' : 'muted-2'
          }`}
        >
          McCOY Climate Systems
        </span>
      </span>
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`group flex items-center gap-2.5 text-left transition-opacity hover:opacity-90 sm:gap-3 ${className}`}
        aria-label="Global Electronics — go to home page"
      >
        {content}
      </button>
    );
  }

  return <div className={`flex items-center gap-2.5 sm:gap-3 ${className}`}>{content}</div>;
};

export default Logo;
