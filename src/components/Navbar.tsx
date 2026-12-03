import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Language, PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { REFINED_EASE } from './MotionPrimitives';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const LanguageToggle: React.FC<{
  language: Language;
  onChange: (lang: Language) => void;
  ariaLabel: string;
  compact?: boolean;
}> = ({ language, onChange, ariaLabel, compact = false }) => {
  return (
    <div
      className={`inline-flex items-center rounded-full bg-[#EBF5F9] border border-slate-200/80 p-0.5 shrink-0 ${
        compact ? 'text-[11px]' : 'text-xs'
      }`}
      role="group"
      aria-label={ariaLabel}
    >
      {(['en', 'es'] as Language[]).map((code) => {
        const active = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onChange(code)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full font-bold uppercase tracking-wider transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE] ${
              active
                ? 'bg-[#00477E] text-white shadow-2xs'
                : 'text-[#4F6D82] hover:text-[#00477E]'
            }`}
          >
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
};

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { language, setLanguage, t } = useLanguage();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 48;
    if (next !== isScrolled) {
      setIsScrolled(next);
    }
  });

  const handleNav = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  if (currentPage === 'thank-you') {
    return (
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="relative max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 h-[76px] flex items-center justify-center">
          <BrandLogo variant="light" onClick={() => handleNav('home')} />
          <div className="absolute right-6 sm:right-10 lg:right-14">
            <LanguageToggle
              language={language}
              onChange={setLanguage}
              ariaLabel={t.nav.languageLabel}
              compact
            />
          </div>
        </div>
      </header>
    );
  }

  const navItems: { label: string; route: PageRoute }[] = [
    { label: t.nav.home, route: 'home' },
    { label: t.nav.about, route: 'about' },
    { label: t.nav.services, route: 'services' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ease-out border-b border-slate-200/80 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_24px_-6px_rgba(0,71,126,0.12)]'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div
        className={`max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-4 lg:gap-8 transition-all duration-300 ease-out ${
          isScrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        {/* Zone 1: Brand Logo */}
        <BrandLogo variant="light" onClick={() => handleNav('home')} />

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE] rounded ${
                  isActive
                    ? 'text-[#0095CE] font-semibold'
                    : 'text-[#314A5E] hover:text-[#00477E]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    transition={{ duration: 0.28, ease: REFINED_EASE }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#0095CE] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA button */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <LanguageToggle
            language={language}
            onChange={setLanguage}
            ariaLabel={t.nav.languageLabel}
          />

          <Button
            variant="primary"
            size="md"
            showArrow
            onClick={() => handleNav('contact')}
          >
            {t.nav.contact}
          </Button>
        </div>

        {/* Mobile Language Toggle + Menu Trigger */}
        <div className="md:hidden flex items-center gap-2 shrink-0">
          <LanguageToggle
            language={language}
            onChange={setLanguage}
            ariaLabel={t.nav.languageLabel}
            compact
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full text-[#00477E] hover:bg-[#EBF5F9] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: REFINED_EASE }}
            className="md:hidden bg-white border-t border-slate-200/80 shadow-lg"
          >
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-4 space-y-2">
              {navItems.map((item) => {
                const isActive = currentPage === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleNav(item.route)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#EBF5F9] text-[#00477E] font-semibold'
                        : 'text-[#314A5E] hover:bg-[#F5FAFC]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  showArrow
                  className="w-full"
                  onClick={() => handleNav('contact')}
                >
                  {t.nav.contact}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
