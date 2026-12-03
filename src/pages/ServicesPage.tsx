import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageRoute, ServiceItem } from '../types';
import { Button } from '../components/Button';
import { CtaBanner } from '../components/CtaBanner';
import { EyebrowPill } from '../components/EyebrowPill';
import { FaqAccordion } from '../components/FaqAccordion';
import { InnerHero } from '../components/InnerHero';
import {
  CountUpMetric,
  Reveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SafeImage } from '../components/SafeImage';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectServiceForQuote: (serviceId: string) => void;
}

type CategoryFilter = 'all' | 'standard' | 'specialized';

const ServiceEditorialCard: React.FC<{
  service: ServiceItem;
  categoryTag: string;
  ctaLabel: string;
  onSelect: (id: string) => void;
  onNavy?: boolean;
}> = ({ service, categoryTag, ctaLabel, onSelect, onNavy = false }) => {
  return (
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
      className={`group w-full h-full bg-white rounded-2xl p-5 sm:p-6 flex flex-col cursor-pointer transition-all duration-250 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 ${
        onNavy
          ? 'border border-white/15 shadow-md hover:shadow-2xl focus-visible:ring-[#58CBF5]'
          : 'border border-slate-200/80 hover:border-[#0095CE] shadow-2xs hover:shadow-xl focus-visible:ring-[#0095CE]'
      }`}
    >
      {/* Top 16:10 Rounded Image */}
      <div className="rounded-xl overflow-hidden aspect-[16/10] mb-5 bg-[#EBF5F9] shrink-0">
        <SafeImage
          src={service.image}
          alt={service.imageAlt}
          fallbackTitle={service.title}
          className={`w-full h-full object-cover ${service.imagePosition || 'object-center'} transition-transform duration-400 ease-out group-hover:scale-[1.04]`}
        />
      </div>

      {/* Compact Icon Badge + Category Tag */}
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-lg bg-[#EBF5F9] group-hover:bg-[#0095CE] text-[#00477E] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
          <ServiceIcon name={service.iconName} className="w-4 h-4" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0095CE]">
          {categoryTag}
        </span>
      </div>

      {/* Title & Concise Description */}
      <h3 className="text-xl font-bold text-[#00477E] leading-snug tracking-tight mb-2.5">
        {service.title}
      </h3>
      <p className="text-sm sm:text-base text-[#4F6D82] leading-relaxed line-clamp-3 flex-1">
        {service.description}
      </p>

      {/* Bottom Interactive Text / Arrow Action */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#00477E] group-hover:text-[#0095CE] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]">
        <span>{ctaLabel}</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
      </div>
    </div>
  );
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onNavigate,
  onSelectServiceForQuote,
}) => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStandard = useMemo(() => {
    if (activeCategory === 'specialized') return [];
    if (!normalizedQuery) return t.standardServices;
    return t.standardServices.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
    );
  }, [activeCategory, normalizedQuery, t.standardServices]);

  const filteredSpecialized = useMemo(() => {
    if (activeCategory === 'standard') return [];
    if (!normalizedQuery) return t.specializedServices;
    return t.specializedServices.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
    );
  }, [activeCategory, normalizedQuery, t.specializedServices]);

  const totalMatches = filteredStandard.length + filteredSpecialized.length;

  const filterTabs: { id: CategoryFilter; label: string; count: number }[] = [
    {
      id: 'all',
      label: t.servicesPage.tabAll,
      count: t.standardServices.length + t.specializedServices.length,
    },
    {
      id: 'standard',
      label: t.servicesPage.tabCommercial,
      count: t.standardServices.length,
    },
    {
      id: 'specialized',
      label: t.servicesPage.tabSpecialized,
      count: t.specializedServices.length,
    },
  ];

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
  };

  return (
    <div>
      {/* 1. Cohesive Deep Navy Inner Hero (Untouched) */}
      <InnerHero
        eyebrow={t.servicesPage.heroEyebrow}
        title={t.servicesPage.heroTitle}
        subtitle={t.servicesPage.heroSubtitle}
        ctaLabel={t.servicesPage.heroCta}
        onCtaClick={() => onNavigate('contact')}
      />

      {/* 2. Clean Filter Pills & Instant Search Toolbar */}
      <section className="bg-white pt-12 lg:pt-16 pb-2">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <Reveal className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200/80">
            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter cleaning services by category"
            >
              {filterTabs.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold tabular-nums transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE] ${
                      isActive
                        ? 'bg-[#00477E] text-white shadow-xs'
                        : 'bg-[#F4FAFD] text-[#314A5E] border border-slate-200/80 hover:border-[#0095CE] hover:text-[#00477E]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isActive ? 'text-[#58CBF5]' : 'text-[#6D899E]'
                      }`}
                    >
                      (<CountUpMetric target={tab.count} duration={0.9} />)
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instant Search Bar */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#0095CE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.servicesPage.searchPlaceholder}
                aria-label={t.servicesPage.searchAria}
                className="w-full rounded-full border border-slate-200/90 bg-white pl-10 pr-9 py-2.5 text-sm text-[#1F3548] placeholder:text-[#7DA4BA] transition-colors hover:border-[#0095CE] focus:outline-none focus:ring-2 focus:ring-[#0095CE]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.servicesPage.clearSearchAria}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full text-[#5A7A91] hover:text-[#00477E] hover:bg-[#EBF5F9] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </Reveal>

          {(normalizedQuery || activeCategory !== 'all') && (
            <div className="mt-4 flex items-center justify-between text-xs sm:text-sm text-[#4F6D82]">
              <p className="tabular-nums">
                {t.servicesPage.showingPrefix}{' '}
                <span className="font-bold text-[#00477E]">{totalMatches}</span>{' '}
                {totalMatches === 1
                  ? t.servicesPage.serviceSingular
                  : t.servicesPage.servicePlural}
                {normalizedQuery
                  ? ` ${t.servicesPage.matchingPrefix} "${searchQuery.trim()}"`
                  : ''}
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleResetFilters}
              >
                {t.servicesPage.resetFilters}
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Empty Search State */}
      {totalMatches === 0 && (
        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 text-center">
            <div className="max-w-lg mx-auto">
              <div className="w-14 h-14 rounded-full bg-[#EBF5F9] text-[#0095CE] flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-[#00477E] mb-2">
                {t.servicesPage.emptyTitle}
              </h2>
              <p className="text-base text-[#4F6D82] leading-relaxed mb-6">
                {t.servicesPage.emptyBody}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleResetFilters}
                >
                  {t.servicesPage.emptyShowAll}
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  showArrow
                  onClick={() => onNavigate('contact')}
                >
                  {t.servicesPage.emptyCustomScope}
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. Commercial Facilities 3-Column Editorial Grid */}
      {filteredStandard.length > 0 && (
        <section className="bg-white py-14 lg:py-20">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <Reveal className="max-w-2xl mb-10 lg:mb-12">
              <EyebrowPill tone="light" className="mb-3.5">
                {t.servicesPage.commercialEyebrow}
              </EyebrowPill>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E]">
                {t.servicesPage.standardHeading}
              </h2>
              <p className="mt-3 text-base text-[#4F6D82] leading-relaxed">
                {t.servicesPage.commercialSubtitle}
              </p>
            </Reveal>

            <StaggerGrid
              key={`std-${activeCategory}-${normalizedQuery}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
              staggerDelay={0.04}
            >
              {filteredStandard.map((service) => (
                <StaggerItem key={service.id} className="flex">
                  <ServiceEditorialCard
                    service={service}
                    categoryTag={t.servicesPage.commercialTag}
                    ctaLabel={t.servicesPage.cardCta}
                    onSelect={onSelectServiceForQuote}
                  />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* 4. Seamless Full-Width Deep Navy Specialized Services Band (3-Column Grid Rhythm) */}
      {filteredSpecialized.length > 0 && (
        <section className="bg-[#00477E] py-16 lg:py-24">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <Reveal className="max-w-2xl mb-10 lg:mb-12">
              <EyebrowPill tone="dark" className="mb-3.5">
                {t.servicesPage.specializedEyebrow}
              </EyebrowPill>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
                {t.servicesPage.specializedHeading}
              </h2>
              <p className="mt-3 text-base text-[#CBE6F5] leading-relaxed">
                {t.servicesPage.specializedSubtitle}
              </p>
            </Reveal>

            <StaggerGrid
              key={`spec-${activeCategory}-${normalizedQuery}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
              staggerDelay={0.04}
            >
              {filteredSpecialized.map((service) => (
                <StaggerItem key={service.id} className="flex">
                  <ServiceEditorialCard
                    service={service}
                    categoryTag={
                      service.id === 'specialized-requests'
                        ? t.servicesPage.customBannerTag
                        : t.servicesPage.specializedTag
                    }
                    ctaLabel={t.servicesPage.cardCta}
                    onSelect={onSelectServiceForQuote}
                    onNavy
                  />
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* 5. Interactive Commercial Cleaning FAQ Accordion */}
      <FaqAccordion
        surface="ice"
        onContactClick={() => onNavigate('contact')}
      />

      {/* 6. Bottom CTA Banner */}
      <CtaBanner onGetQuote={() => onNavigate('contact')} />
    </div>
  );
};
