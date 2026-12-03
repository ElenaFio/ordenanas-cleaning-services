import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  FileText,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { IMAGES } from '../data/siteData';
import { HomeFeatureItem } from '../i18n/translations';
import { InfoModalTopic, PageRoute, ServiceItem, TestimonialItem } from '../types';
import { Button } from '../components/Button';
import { CtaBanner } from '../components/CtaBanner';
import { EyebrowPill } from '../components/EyebrowPill';
import { FaqAccordion } from '../components/FaqAccordion';
import {
  CountUpMetric,
  REFINED_EASE,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectServiceForQuote: (serviceId: string) => void;
  onOpenModal: (topic: InfoModalTopic) => void;
}

const TestimonialCard: React.FC<{ item: TestimonialItem }> = ({ item }) => (
  <article className="w-[340px] sm:w-[380px] shrink-0 rounded-2xl bg-white p-7 border border-slate-200/70 shadow-sm hover:shadow-md transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 flex flex-col justify-between">
    <div>
      {/* 5 Cyan Stars */}
      <div
        className="flex items-center gap-1 mb-5"
        aria-label="5 out of 5 stars"
      >
        {[0, 1, 2, 3, 4].map((starIdx) => (
          <Star
            key={starIdx}
            className="w-4 h-4 fill-[#0095CE] text-[#0095CE]"
            aria-hidden="true"
          />
        ))}
      </div>

      {/* Balanced Client Quote */}
      <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed mb-6">
        &ldquo;{item.quote}&rdquo;
      </p>
    </div>

    {/* Author Footer */}
    <div className="pt-5 border-t border-slate-100 flex items-center gap-3.5">
      <div className="w-11 h-11 rounded-full bg-[#EBF5F9] border border-[#0095CE]/25 text-[#00477E] font-bold text-sm flex items-center justify-center shrink-0">
        {item.initials}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-bold text-[#00477E] leading-snug truncate">
          {item.author}
        </p>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-0.5 leading-snug truncate">
          {item.role} &middot; {item.company}
        </p>
      </div>
    </div>
  </article>
);

const HomeServiceCard: React.FC<{
  service: ServiceItem;
  ctaLabel: string;
  ringVariant?: 'ice' | 'navy';
  onSelect: (serviceId: string) => void;
}> = ({ service, ctaLabel, ringVariant = 'ice', onSelect }) => (
  <div
    onClick={() => onSelect(service.id)}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect(service.id);
      }
    }}
    className={`group w-full h-full bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/70 shadow-xs hover:shadow-md hover:border-[#0095CE]/40 hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 ${
      ringVariant === 'navy'
        ? 'focus-visible:ring-[#58CBF5]'
        : 'focus-visible:ring-[#00477E]'
    }`}
  >
    {/* Top Rounded Image */}
    <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#EBF5F9] shrink-0">
      <SafeImage
        src={service.image}
        alt={service.imageAlt}
        fallbackTitle={service.title}
        className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
      />
    </div>

    {/* Overlapping Bottom-Left Circular Icon Badge */}
    <div className="w-11 h-11 rounded-full bg-white border border-slate-200/90 shadow-xs flex items-center justify-center -mt-6 ml-3 relative z-10 text-[#00477E] group-hover:border-[#0095CE] group-hover:text-[#0095CE] transition-colors duration-250 shrink-0">
      <ServiceIcon name={service.iconName} className="w-5 h-5" />
    </div>

    {/* Title & Concise 2-3 Line Description */}
    <h3 className="mt-3.5 text-lg sm:text-xl font-bold text-[#00477E] leading-snug tracking-tight">
      {service.title}
    </h3>
    <p className="mt-2 text-slate-600 text-sm leading-relaxed line-clamp-3">
      {service.homeDescription || service.description}
    </p>

    {/* Bottom Aligned SEE DETAILS -> / VER DETALLES -> Action */}
    <div className="mt-auto pt-5 flex items-center gap-2.5">
      <span className="text-xs font-bold uppercase tracking-wider text-[#00477E] border-b border-[#00477E]/60 pb-0.5 transition-colors duration-250 group-hover:text-[#0095CE] group-hover:border-[#0095CE]">
        {ctaLabel}
      </span>
      <span className="w-6 h-6 rounded-full bg-[#0095CE] group-hover:bg-[#0082B5] text-white inline-flex items-center justify-center shrink-0 transition-colors duration-250">
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </div>
  </div>
);

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
  onOpenModal,
}) => {
  const { t } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const topServices = t.standardServices.filter((s) => s.featuredOnHome);
  const featuredSpecialized = t.specializedServices.filter(
    (s) => s.featuredOnHome
  );
  const testimonials = t.testimonials.items;

  const renderFeatureIcon = (icon: HomeFeatureItem['icon']) => {
    switch (icon) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Briefcase':
        return <Briefcase className="w-5 h-5" />;
      case 'UserCheck':
        return <UserCheck className="w-5 h-5" />;
      case 'Award':
        return <Award className="w-5 h-5" />;
    }
  };

  return (
    <div>
      {/* 1. Full-Bleed Hero Section with High-Contrast Directional Deep Navy Overlay */}
      <section className="relative w-full overflow-hidden bg-[#00477E] text-white py-16 sm:py-20 lg:py-24 min-h-[580px] lg:min-h-[640px] flex items-center">
        {/* Full-Bleed Featured Background Photograph */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <SafeImage
            src={IMAGES.heroTeam}
            alt="Ordenana's Cleaning Services commercial cleaning team in a modern corporate office"
            fallbackTitle="Commercial Janitorial Team"
            className="block w-full h-full object-cover object-[center_32%]"
          />
          {/* Mobile & Tablet Scrim */}
          <div className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#00477E] via-[#00477E]/90 to-[#00477E]/60" />
          {/* Desktop Directional Deep Navy Scrim: Strong Contrast Left, Clean Open Photo Right */}
          <div className="hidden lg:block absolute inset-0 bg-[linear-gradient(90deg,#00477E_0%,#00477E_36%,rgba(0,71,126,0.92)_48%,rgba(0,71,126,0.58)_62%,rgba(0,71,126,0.15)_78%,rgba(0,71,126,0)_92%)]" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Badge, Headline, Subtitle, Signature Pill CTA, Bottom Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, ease: REFINED_EASE }}
              className="lg:col-span-7 flex flex-col justify-between gap-10"
            >
              <div className="space-y-6">
                {/* Top Translucent Pill Badge */}
                <EyebrowPill tone="dark">{t.hero.badge}</EyebrowPill>

                {/* Bold White Display Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-bold tracking-tight leading-[1.08] text-white text-balance max-w-2xl">
                  {t.hero.title}
                </h1>

                {/* Concise Light-Blue / White Subtitle */}
                <p className="text-base sm:text-lg text-[#CBE6F5] max-w-xl leading-relaxed">
                  {t.hero.subtitle}
                </p>

                {/* Signature Webflow-Style Pill CTA + Secondary Pill Button */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button
                    variant="pill-cta"
                    ringOffset="navy"
                    onClick={() => onNavigate('contact')}
                  >
                    {t.hero.ctaPrimary}
                  </Button>

                  <Button
                    variant="hero-secondary"
                    size="lg"
                    ringOffset="navy"
                    leftIcon={<FileText className="w-4 h-4 text-[#58CBF5]" />}
                    showArrow
                    onClick={() => onOpenModal('brochure')}
                  >
                    {t.hero.ctaSecondary}
                  </Button>
                </div>
              </div>

              {/* Bottom 3-Column Metrics Row */}
              <div className="grid grid-cols-3 gap-6 lg:gap-8 pt-8 border-t border-white/15 w-full max-w-xl">
                <div>
                  <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
                    <CountUpMetric target={30} suffix="+" duration={1.1} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#B8DCEF] mt-1 leading-snug">
                    {t.hero.metric1Label}
                  </p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
                    <CountUpMetric target={100} suffix="%" duration={1.25} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#B8DCEF] mt-1 leading-snug">
                    {t.hero.metric2Label}
                  </p>
                </div>
                <div>
                  <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight tabular-nums">
                    <CountUpMetric target={24} suffix="/7" duration={1.0} />
                  </p>
                  <p className="text-xs sm:text-sm text-[#B8DCEF] mt-1 leading-snug">
                    {t.hero.metric3Label}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. 3-Column Navy Feature Strip */}
      <section className="bg-[#003B6B] text-white py-14 lg:py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {t.homeFeatures.map((feature) => (
              <StaggerItem
                key={feature.id}
                className="group w-full h-full flex flex-col items-start text-left p-6 sm:p-7 rounded-2xl bg-white/[0.04] border border-white/12 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/[0.08] hover:border-[#0095CE]/60"
              >
                <div className="w-12 h-12 rounded-full bg-white/15 border border-white/25 text-[#58CBF5] flex items-center justify-center mb-5 transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#0095CE] group-hover:text-white group-hover:border-[#0095CE]">
                  {renderFeatureIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-semibold text-white leading-snug mb-2">
                  {feature.title}
                </h3>
                <p className="text-base text-[#CBE3F3] leading-relaxed">
                  {feature.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Editorial Two-Column Trust Section ("Why Choose Us") */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Eyebrow with Icon, Headline, Paragraph, Divided Checklist, Bottom CTA */}
            <Reveal className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div>
                <EyebrowPill
                  tone="light"
                  icon={
                    <ShieldCheck
                      className="w-3.5 h-3.5 text-[#0095CE] shrink-0"
                      aria-hidden="true"
                    />
                  }
                >
                  {t.trust.eyebrow}
                </EyebrowPill>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] leading-tight text-balance mt-3.5">
                  {t.trust.titleBefore}
                  <span className="text-[#0095CE]">{t.trust.titleHighlight}</span>
                </h2>

                <p className="text-base text-[#516E84] leading-relaxed mt-3.5">
                  {t.trust.intro}
                </p>
              </div>

              {/* Three Clean Checklist Rows Separated by Subtle Dividers */}
              <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {t.trust.checklist.map((item) => (
                  <li key={item.id} className="py-3.5 flex items-start gap-4">
                    <span className="w-6 h-6 rounded-full bg-[#0095CE] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      <Check className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-base text-[#314A5E] font-medium leading-relaxed">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Bottom Single Primary CTA */}
              <div className="pt-1">
                <Button
                  variant="primary"
                  size="md"
                  showArrow
                  onClick={() => onNavigate('about')}
                >
                  {t.trust.aboutCta}
                </Button>
              </div>
            </Reveal>

            {/* Right Column: Single Clean Full-Height Photograph */}
            <Reveal delay={0.1} className="lg:col-span-6 h-full">
              <div className="group relative w-full rounded-2xl overflow-hidden shadow-md border border-slate-200/70 aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[400px] bg-[#EBF5F9]">
                <SafeImage
                  src={IMAGES.glovedCare}
                  alt={t.trust.imageAlt}
                  fallbackTitle="Certified Sanitization"
                  className="lg:absolute lg:inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4A. Soft Ice-Blue Commercial Services Showcase ("Top Services") */}
      <section className="bg-[#EBF5F9] border-t border-slate-200/70 py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Header Row */}
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div className="max-w-2xl">
              <EyebrowPill tone="light" className="mb-3.5">
                {t.homeShowcase.eyebrow}
              </EyebrowPill>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] leading-tight text-balance">
                {t.homeShowcase.title}
              </h2>
              <p className="mt-3 text-base text-[#4F6D82] leading-relaxed">
                {t.homeShowcase.subtitle}
              </p>
            </div>

            <Button
              variant="primary"
              size="md"
              ringOffset="ice"
              showArrow
              className="self-start sm:self-end shrink-0"
              onClick={() => onNavigate('services')}
            >
              {t.homeShowcase.seeMore}
            </Button>
          </Reveal>

          {/* 3-Column Equal-Height White Cards */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {topServices.map((service) => (
              <StaggerItem key={service.id} className="flex h-full">
                <HomeServiceCard
                  service={service}
                  ctaLabel={t.homeShowcase.seeDetails}
                  ringVariant="ice"
                  onSelect={onSelectServiceForQuote}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4B. Seamless Full-Width Deep Navy Specialized Services Band */}
      <section className="bg-[#00477E] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 lg:mb-12">
            <div className="max-w-2xl">
              <EyebrowPill tone="dark" className="mb-3.5">
                {t.homeShowcase.specializedEyebrow}
              </EyebrowPill>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight text-balance">
                {t.homeShowcase.specializedTitle}
              </h2>
              <p className="mt-3 text-base text-[#CBE6F5] leading-relaxed">
                {t.homeShowcase.specializedSubtitle}
              </p>
            </div>

            <Button
              variant="accent"
              size="md"
              ringOffset="navy"
              showArrow
              className="self-start sm:self-end shrink-0"
              onClick={() => onNavigate('services')}
            >
              {t.homeShowcase.seeMore}
            </Button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {featuredSpecialized.map((service) => (
              <StaggerItem key={service.id} className="flex h-full">
                <HomeServiceCard
                  service={service}
                  ctaLabel={t.homeShowcase.seeDetails}
                  ringVariant="navy"
                  onSelect={onSelectServiceForQuote}
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Infinite Smooth Auto-Scrolling Testimonials Marquee */}
      <section className="bg-[#EBF5F9] py-16 lg:py-24 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
            <EyebrowPill tone="light" className="mb-3.5">
              {t.testimonials.eyebrow}
            </EyebrowPill>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] text-balance">
              {t.testimonials.title}
            </h2>
            <p className="mt-3 text-base text-[#4F6D82] leading-relaxed">
              {t.testimonials.subtitle}
            </p>
          </Reveal>
        </div>

        {shouldReduceMotion ? (
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="flex gap-6 overflow-x-auto pb-4 items-stretch">
              {testimonials.map((item) => (
                <TestimonialCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        ) : (
          <div
            className="marquee-wrapper relative w-full overflow-hidden py-2"
            style={{
              maskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
          >
            <div className="flex w-max animate-marquee items-stretch">
              <div className="flex shrink-0 gap-6 pr-6 items-stretch">
                {testimonials.map((item) => (
                  <TestimonialCard key={`a-${item.id}`} item={item} />
                ))}
              </div>
              <div
                className="flex shrink-0 gap-6 pr-6 items-stretch"
                aria-hidden="true"
              >
                {testimonials.map((item) => (
                  <TestimonialCard key={`b-${item.id}`} item={item} />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 6. Interactive Commercial Cleaning FAQ Accordion */}
      <FaqAccordion
        surface="white"
        onContactClick={() => onNavigate('contact')}
      />

      {/* 7. Bottom CTA Banner */}
      <CtaBanner onGetQuote={() => onNavigate('contact')} />
    </div>
  );
};
