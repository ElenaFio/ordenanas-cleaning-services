import React from 'react';

interface EyebrowPillProps {
  children: React.ReactNode;
  tone?: 'light' | 'dark';
  icon?: React.ReactNode;
  className?: string;
}

export const EyebrowPill: React.FC<EyebrowPillProps> = ({
  children,
  tone = 'light',
  icon,
  className = '',
}) => {
  const toneClasses =
    tone === 'dark'
      ? 'bg-white/10 backdrop-blur-xs border-white/15 text-white'
      : 'bg-white border-slate-200/80 shadow-2xs text-[#00477E]';

  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-[0.12em] ${toneClasses} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </div>
  );
};
