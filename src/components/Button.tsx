import React from 'react';
import { ArrowRight } from 'lucide-react';

export type ButtonVariant =
  | 'pill-cta'
  | 'hero-secondary'
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'ghost';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRingOffset = 'white' | 'ice' | 'navy' | 'cyan';

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  ringOffset?: ButtonRingOffset;
  showArrow?: boolean;
  leftIcon?: React.ReactNode;
}

const RING_OFFSET_CLASSES: Record<ButtonRingOffset, string> = {
  white:
    'focus-visible:ring-[#0095CE] focus-visible:ring-offset-2 focus-visible:ring-offset-white',
  ice: 'focus-visible:ring-[#0095CE] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EBF5F9]',
  navy: 'focus-visible:ring-[#58CBF5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#00477E]',
  cyan: 'focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0095CE]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'text-xs sm:text-sm px-4 py-2 gap-2',
  md: 'text-sm px-6 py-3 gap-2',
  lg: 'text-sm sm:text-base px-7 py-3.5 gap-2.5',
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  'pill-cta':
    'bg-white hover:bg-[#F2FAFE] text-[#00477E] font-bold text-sm sm:text-base pl-6 pr-2 py-2 gap-4 shadow-md hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0',
  'hero-secondary':
    'bg-white/5 hover:bg-white/15 text-white/95 hover:text-white font-semibold border border-white/30 hover:border-white/55 backdrop-blur-xs hover:-translate-y-0.5 active:translate-y-0',
  primary:
    'bg-[#00477E] hover:bg-[#003661] text-white font-semibold shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  accent:
    'bg-[#0095CE] hover:bg-[#007FB2] text-white font-semibold shadow-xs hover:shadow-md hover:-translate-y-0.5 active:translate-y-0',
  secondary:
    'bg-white hover:bg-[#F4FAFD] text-[#00477E] font-semibold border border-slate-200/90 hover:border-[#0095CE] shadow-2xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0',
  ghost:
    'bg-transparent hover:bg-[#EBF5F9]/80 text-[#00477E] hover:text-[#0095CE] font-semibold',
};

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  ringOffset = 'white',
  showArrow = false,
  leftIcon,
  className = '',
  children,
  type = 'button',
  ...props
}) => {
  const baseClasses =
    'group inline-flex items-center justify-center rounded-full tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus:outline-none focus-visible:ring-2 disabled:opacity-60 disabled:cursor-not-allowed';

  const sizeClass = variant === 'pill-cta' ? '' : SIZE_CLASSES[size];

  return (
    <button
      type={type}
      className={`${baseClasses} ${VARIANT_CLASSES[variant]} ${sizeClass} ${RING_OFFSET_CLASSES[ringOffset]} ${className}`}
      {...props}
    >
      {leftIcon && (
        <span className="inline-flex items-center shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transform-none">
          {leftIcon}
        </span>
      )}

      <span>{children}</span>

      {variant === 'pill-cta' && (
        <span className="w-10 h-10 rounded-full bg-[#0095CE] group-hover:bg-[#007FB2] text-white flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transform-none">
          <ArrowRight className="w-4 h-4 stroke-[2.25] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transform-none" />
        </span>
      )}

      {variant !== 'pill-cta' && showArrow && (
        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 motion-reduce:transform-none" />
      )}
    </button>
  );
};
