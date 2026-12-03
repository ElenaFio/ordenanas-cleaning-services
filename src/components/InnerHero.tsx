import React from 'react';
import { motion } from 'motion/react';
import { Button } from './Button';
import { EyebrowPill } from './EyebrowPill';
import { REFINED_EASE } from './MotionPrimitives';

interface InnerHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  onCtaClick: () => void;
}

export const InnerHero: React.FC<InnerHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  onCtaClick,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#00477E] text-white py-14 sm:py-16 lg:py-20">
      {/* Faint structural architectural grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.045) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
        aria-hidden="true"
      />

      {/* Oversized ultra-subtle ambient circles matching Home Hero */}
      <div
        className="absolute -top-[340px] -left-[220px] w-[680px] h-[680px] rounded-full bg-white/[0.025] border border-white/10 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-[420px] -right-[200px] w-[820px] h-[820px] rounded-full bg-[#0095CE]/[0.06] border border-white/10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: REFINED_EASE }}
          className="max-w-3xl mx-auto space-y-5"
        >
          {/* Top Uppercase Translucent Pill Badge */}
          <EyebrowPill tone="dark">{eyebrow}</EyebrowPill>

          {/* Bold White Display Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.1] text-white text-balance">
            {title}
          </h1>

          {/* Concise Ice-Blue / White Subtitle */}
          <p className="text-base sm:text-lg text-[#CBE6F5] leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>

          {/* Centered White Pill CTA with Circular Cyan Icon Badge */}
          <div className="pt-2">
            <Button
              variant="pill-cta"
              ringOffset="navy"
              onClick={onCtaClick}
            >
              {ctaLabel}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
