import React from 'react';
import { Award, Eye, MapPin, Quote, Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES } from '../data/siteData';
import { PageRoute } from '../types';
import { CtaBanner } from '../components/CtaBanner';
import { EyebrowPill } from '../components/EyebrowPill';
import { InnerHero } from '../components/InnerHero';
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div>
      {/* 1. Cohesive Deep Navy Inner Hero */}
      <InnerHero
        eyebrow={t.about.heroEyebrow}
        title={t.about.heroTitle}
        subtitle={t.about.heroSubtitle}
        ctaLabel={t.about.heroCta}
        onCtaClick={() => onNavigate('contact')}
      />

      {/* 2. Company History + Mission & Vision */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <EyebrowPill tone="light" className="mb-3.5">
              {t.about.historyEyebrow}
            </EyebrowPill>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] mb-3.5">
              {t.about.historyTitle}
            </h2>
            <p className="text-base text-[#4F6D82] leading-relaxed">
              {t.about.historyBody}
            </p>
          </Reveal>

          {/* 2 Side-by-Side Cleaning Photos */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8 mb-6 lg:mb-8">
            <StaggerItem className="lg:col-span-6">
              <div className="group rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-slate-200/80">
                <SafeImage
                  src={IMAGES.glovedCare}
                  alt="Cleaner in yellow gloves disinfecting wooden office workstation"
                  fallbackTitle="Attention to Every Detail"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </StaggerItem>
            <StaggerItem className="lg:col-span-6">
              <div className="group rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-slate-200/80">
                <SafeImage
                  src={IMAGES.heroTeam}
                  alt="Ordenana janitorial crew maintaining a bright modern workspace"
                  fallbackTitle="Dedicated Commercial Teams"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </StaggerItem>
          </StaggerGrid>

          {/* Mission & Vision Bordered Cards */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
            <StaggerItem className="lg:col-span-6">
              <div className="group h-full border border-slate-200/80 hover:border-[#0095CE] rounded-2xl p-6 sm:p-8 bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-11 h-11 rounded-full bg-[#0095CE] group-hover:bg-[#00477E] text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0095CE] group-hover:text-[#00477E] transition-colors">
                    {t.about.missionTitle}
                  </h3>
                </div>
                <p className="text-base text-[#4F6D82] leading-relaxed">
                  {t.about.missionBody}
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="lg:col-span-6">
              <div className="group h-full border border-slate-200/80 hover:border-[#0095CE] rounded-2xl p-6 sm:p-8 bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-11 h-11 rounded-full bg-[#0095CE] group-hover:bg-[#00477E] text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                    <Eye className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#0095CE] group-hover:text-[#00477E] transition-colors">
                    {t.about.visionTitle}
                  </h3>
                </div>
                <p className="text-base text-[#4F6D82] leading-relaxed">
                  {t.about.visionBody}
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Founder Profile */}
      <section className="bg-white pb-16 lg:pb-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <EyebrowPill tone="light" className="mb-3.5">
              {t.about.founderEyebrow}
            </EyebrowPill>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E]">
              {t.about.founderTitle}
            </h2>
            <p className="text-base text-[#4F6D82] leading-relaxed mt-3">
              {t.about.founderSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Clean Unobstructed Full-Height Portrait */}
            <Reveal delay={0.05} className="lg:col-span-5 h-full">
              <div className="group relative w-full rounded-2xl overflow-hidden border border-slate-200/70 shadow-sm aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[380px] bg-[#EBF5F9]">
                <SafeImage
                  src={IMAGES.founderPortrait}
                  alt="Francisco Ordenana, CEO and Owner of Ordenana's Cleaning Services"
                  fallbackTitle="Francisco Ordenana"
                  className="lg:absolute lg:inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            {/* Right Column: Top Quote Pill + Main White Profile Card */}
            <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
              {/* Top Mission Quote Callout Pill */}
              <div className="rounded-2xl sm:rounded-full bg-[#EBF5F9] border border-[#0095CE]/25 px-5 py-4 flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full bg-[#00477E] text-white flex items-center justify-center shrink-0 shadow-xs"
                  aria-hidden="true"
                >
                  <Quote className="w-4 h-4 fill-current" />
                </div>
                <p className="text-sm sm:text-[15px] font-medium text-[#00477E] leading-relaxed">
                  {t.about.founderQuote}
                </p>
              </div>

              {/* Main White Profile Card */}
              <div className="flex-1 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/70 shadow-xs flex flex-col justify-between gap-6">
                {/* Top Identity Row */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-full bg-[#EBF5F9] border border-[#0095CE]/25 text-[#00477E] font-bold text-sm flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    FO
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#00477E] leading-tight">
                      Francisco Ordenana
                    </h3>
                    <p className="text-sm font-semibold text-[#0095CE] mt-0.5">
                      {t.about.founderRole}
                    </p>
                  </div>
                </div>

                {/* Key Profile Metadata Lines */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#EBF5F9] text-[#0095CE] flex items-center justify-center shrink-0">
                      <Award className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {t.about.founderExperienceLabel}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-[#00477E] tabular-nums">
                        {t.about.founderExperienceValue}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#EBF5F9] text-[#0095CE] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {t.about.founderRegionLabel}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-[#00477E]">
                        {t.about.founderRegionValue}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Concise Biography Paragraph */}
                <p className="text-base text-[#4F6D82] leading-relaxed">
                  {t.about.founderBio}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Bottom CTA Banner */}
      <CtaBanner onGetQuote={() => onNavigate('contact')} />
    </div>
  );
};
