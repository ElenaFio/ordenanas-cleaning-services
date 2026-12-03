import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES } from '../data/siteData';
import { Button } from './Button';
import { EyebrowPill } from './EyebrowPill';
import { Reveal } from './MotionPrimitives';
import { SafeImage } from './SafeImage';

interface CtaBannerProps {
  onGetQuote: () => void;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({ onGetQuote }) => {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-[#00477E] text-white py-16 lg:py-20">
      {/* Subtle oversized ambient curve/arc accents matching the Hero aesthetic */}
      <div
        className="absolute -top-[340px] -left-[220px] w-[700px] h-[700px] rounded-full bg-white/[0.025] border border-white/12 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-[420px] -right-[220px] w-[860px] h-[860px] rounded-full bg-[#0095CE]/[0.06] border border-white/12 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow Pill, Headline, Subtitle & Signature Pill CTA */}
          <Reveal className="lg:col-span-6 space-y-5">
            <EyebrowPill tone="dark">{t.ctaBanner.eyebrow}</EyebrowPill>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.12] text-balance max-w-xl">
              {t.ctaBanner.title}
            </h2>

            <p className="text-base sm:text-lg text-[#CBE6F5] leading-relaxed max-w-xl">
              {t.ctaBanner.subtitle}
            </p>

            <div className="pt-2">
              <Button
                variant="pill-cta"
                ringOffset="navy"
                onClick={onGetQuote}
              >
                {t.ctaBanner.button}
              </Button>
            </div>
          </Reveal>

          {/* Right Column: Clean Rounded Commercial Cleaning Team Photo */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="group relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[16/10] sm:aspect-[16/11] bg-[#003661]">
              <SafeImage
                src={IMAGES.heroTeam}
                alt={t.ctaBanner.imageAlt}
                fallbackTitle="Ordenana's Cleaning Services"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
