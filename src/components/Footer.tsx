import React from 'react';
import { Facebook, Instagram, Mail, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/siteData';
import { InfoModalTopic, PageRoute } from '../types';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCity: (cityName: string) => void;
  onOpenModal: (topic: InfoModalTopic) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectCity,
  onOpenModal,
}) => {
  const { t } = useLanguage();

  const serviceAreaLinks = [
    'San Francisco',
    'Sacramento',
    'San José',
    'Los Angeles',
    'San Bernardino',
    'San Diego',
  ];

  const navigationLinks: { label: string; route: PageRoute }[] = [
    { label: t.nav.home, route: 'home' },
    { label: t.nav.about, route: 'about' },
    { label: t.nav.services, route: 'services' },
    { label: t.footer.requestQuote, route: 'contact' },
  ];

  return (
    <footer className="bg-[#111619] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          {/* Left Column (4 cols): Brand Summary, Direct Contact Info & Social Links */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <BrandLogo variant="dark" onClick={() => onNavigate('home')} />
              <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
                {t.footer.summary}
              </p>
            </div>

            {/* Direct Phone & Email Contact Details */}
            <div className="space-y-2.5">
              <a
                href={CONTACT_INFO.phoneHref}
                className="flex items-center gap-2.5 text-sm text-gray-300 hover:text-[#0095CE] transition-colors tabular-nums w-fit focus:outline-none focus-visible:underline"
              >
                <Phone className="w-4 h-4 text-[#0095CE] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center gap-2.5 text-sm text-gray-300 hover:text-[#0095CE] transition-colors w-fit focus:outline-none focus-visible:underline"
              >
                <Mail className="w-4 h-4 text-[#0095CE] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.emailDisplay}</span>
              </a>
            </div>

            {/* Follow Us Social Links */}
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0095CE] mb-3">
                {t.footer.followUs}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contact.facebookAria}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#0095CE] hover:border-[#0095CE] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
                >
                  <Facebook className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.contact.instagramAria}
                  className="w-9 h-9 rounded-full bg-white/10 border border-white/15 text-white hover:bg-[#0095CE] hover:border-[#0095CE] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
                >
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Columns (8 cols across 3 even columns): Service Areas, Navigation, Legal & Compliance */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:gap-10">
            {/* Column 1: Service Areas */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0095CE] mb-4">
                {t.footer.serviceAreas}
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                {serviceAreaLinks.map((city) => (
                  <li key={city}>
                    <button
                      type="button"
                      onClick={() => onSelectCity(city)}
                      className="hover:text-[#0095CE] transition-colors text-left cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      {city}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0095CE] mb-4">
                {t.footer.navigationTitle}
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                {navigationLinks.map((item) => (
                  <li key={item.route}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="hover:text-[#0095CE] transition-colors text-left cursor-pointer focus:outline-none focus-visible:underline"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Legal & Compliance */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#0095CE] mb-4">
                {t.footer.legalCompliance}
              </h3>
              <ul className="space-y-3 text-sm text-gray-300">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('certifications')}
                    className="hover:text-[#0095CE] transition-colors text-left cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    {t.footer.certifications}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('sustainability')}
                    className="hover:text-[#0095CE] transition-colors text-left cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    {t.footer.sustainability}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('privacy')}
                    className="hover:text-[#0095CE] transition-colors text-left cursor-pointer focus:outline-none focus-visible:underline"
                  >
                    {t.footer.privacy}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('license')}
                    className="hover:text-[#0095CE] transition-colors text-left cursor-pointer tabular-nums focus:outline-none focus-visible:underline"
                  >
                    {t.footer.license}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-xs text-[#6B96AC]">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};
