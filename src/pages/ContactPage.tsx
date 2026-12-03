import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CONTACT_INFO } from '../data/siteData';
import { ContactSubmission, PageRoute } from '../types';
import { Button } from '../components/Button';
import { CaliforniaMap } from '../components/CaliforniaMap';
import { EyebrowPill } from '../components/EyebrowPill';
import { InnerHero } from '../components/InnerHero';
import { Reveal } from '../components/MotionPrimitives';
import { ServiceSelect } from '../components/ServiceSelect';

interface ContactPageProps {
  initialService: string;
  initialCity: string;
  onNavigate: (page: PageRoute) => void;
  onSubmitSuccess: (submission: ContactSubmission) => void;
}

type ContactField = 'fullName' | 'email' | 'phone' | 'service';
type ErrorKey =
  | 'fullName'
  | 'emailRequired'
  | 'emailInvalid'
  | 'phoneRequired'
  | 'phoneMin'
  | 'service';

export const ContactPage: React.FC<ContactPageProps> = ({
  initialService,
  initialCity,
  onNavigate,
  onSubmitSuccess,
}) => {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState('');
  const [selectedCity, setSelectedCity] = useState(
    () => initialCity || t.serviceAreas[0].name
  );
  const [errors, setErrors] = useState<Partial<Record<ContactField, ErrorKey>>>(
    {}
  );

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (initialCity) {
      setSelectedCity(initialCity);
    }
  }, [initialCity]);

  const validate = () => {
    const nextErrors: Partial<Record<ContactField, ErrorKey>> = {};
    if (!fullName.trim()) {
      nextErrors.fullName = 'fullName';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      nextErrors.email = 'emailRequired';
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'emailInvalid';
    }
    const digits = phone.replace(/\D/g, '');
    if (!phone.trim()) {
      nextErrors.phone = 'phoneRequired';
    } else if (digits.length < 7) {
      nextErrors.phone = 'phoneMin';
    }
    if (!service) {
      nextErrors.service = 'service';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const trimmedName = fullName.trim();
    const parts = trimmedName.split(/\s+/);
    const firstName = parts[0] ?? trimmedName;
    const lastName = parts.slice(1).join(' ');

    onSubmitSuccess({
      firstName,
      lastName,
      email: email.trim(),
      phone: phone.trim(),
      service,
      message: message.trim(),
    });
  };

  const clearFieldError = (field: ContactField) => {
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  return (
    <div>
      {/* 1. Cohesive Deep Navy Inner Hero */}
      <InnerHero
        eyebrow={t.contact.heroEyebrow}
        title={t.contact.heroTitle}
        subtitle={t.contact.heroSubtitle}
        ctaLabel={t.contact.heroCta}
        onCtaClick={() => onNavigate('services')}
      />

      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Editorial Split Section Header */}
          <Reveal className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-10 lg:mb-12">
            <div className="max-w-xl">
              <EyebrowPill tone="light" className="mb-3.5">
                {t.contact.formEyebrow}
              </EyebrowPill>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] leading-tight text-balance">
                {t.contact.formTitle}
              </h2>
            </div>

            <p className="text-base text-[#4F6D82] leading-relaxed max-w-md lg:text-right">
              {t.contact.formSubtitle}
            </p>
          </Reveal>

          {/* Top Two-Column Main Block: Clean 7/5 White Form + Soft Ice-Blue Contact Details Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Clean White Form Card */}
            <Reveal className="relative z-20 lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-slate-200/80 shadow-xs flex flex-col">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex-1 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  {/* Row 1 (2 Columns): Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-sm font-semibold text-[#00477E] mb-1.5"
                      >
                        {t.contact.fullNameLabel}
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearFieldError('fullName');
                        }}
                        placeholder={t.contact.fullNamePlaceholder}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1F3548] placeholder:text-[#8FB9CE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095CE] ${
                          errors.fullName
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-200/80 bg-white hover:border-[#0095CE]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.contact.errors[errors.fullName]}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#00477E] mb-1.5"
                      >
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearFieldError('email');
                        }}
                        placeholder={t.contact.emailPlaceholder}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1F3548] placeholder:text-[#8FB9CE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095CE] ${
                          errors.email
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-200/80 bg-white hover:border-[#0095CE]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.contact.errors[errors.email]}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 2 (2 Columns): Phone & Services Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-semibold text-[#00477E] mb-1.5"
                      >
                        {t.contact.phoneLabel}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          clearFieldError('phone');
                        }}
                        placeholder={t.contact.phonePlaceholder}
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#1F3548] placeholder:text-[#8FB9CE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095CE] ${
                          errors.phone
                            ? 'border-red-500 bg-red-50/40'
                            : 'border-slate-200/80 bg-white hover:border-[#0095CE]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.contact.errors[errors.phone]}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-semibold text-[#00477E] mb-1.5"
                      >
                        {t.contact.serviceDropdownLabel}
                      </label>
                      <ServiceSelect
                        id="contact-service"
                        value={service}
                        placeholder={t.contact.servicePlaceholder}
                        hasError={Boolean(errors.service)}
                        groups={[
                          {
                            label: t.contact.commercialGroup,
                            items: t.standardServices,
                          },
                          {
                            label: t.contact.specializedGroup,
                            items: t.specializedServices,
                          },
                        ]}
                        onChange={(selectedId) => {
                          setService(selectedId);
                          clearFieldError('service');
                        }}
                      />
                      {errors.service && (
                        <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{t.contact.errors[errors.service]}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Row 3 (Full Width): Message Textarea */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#00477E] mb-1.5"
                    >
                      {t.contact.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.messagePlaceholder}
                      className="w-full rounded-xl border border-slate-200/80 hover:border-[#0095CE] px-3.5 py-2.5 text-sm text-[#1F3548] placeholder:text-[#8FB9CE] transition-colors focus:outline-none focus:ring-2 focus:ring-[#0095CE] resize-y min-h-[136px]"
                    />
                  </div>
                </div>

                {/* Form Action Footer */}
                <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    showArrow
                  >
                    {t.contact.sendMessageButton}
                  </Button>

                  <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#4F6D82]">
                    <Clock className="w-4 h-4 text-[#0095CE] shrink-0" />
                    <span>{t.contact.responseNote}</span>
                  </p>
                </div>
              </form>
            </Reveal>

            {/* Right Column: Soft Ice-Blue Contact Details Panel */}
            <Reveal
              delay={0.08}
              className="lg:col-span-5 bg-[#EBF5F9] rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#0095CE]/15 flex flex-col justify-between gap-8"
            >
              <div>
                <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#00477E] leading-snug">
                  {t.contact.detailsTitle}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#4F6D82] leading-relaxed">
                  {t.contact.detailsSubtitle}
                </p>

                {/* Direct Contact Rows */}
                <div className="mt-8 space-y-5">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="group flex items-center justify-between gap-4 rounded-xl bg-white/80 hover:bg-white border border-[#0095CE]/15 hover:border-[#0095CE]/40 p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-[#00477E] group-hover:bg-[#0095CE] text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                        <Phone className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0095CE]">
                          {t.contact.callEyebrow}
                        </p>
                        <p className="text-base sm:text-lg font-bold text-[#00477E] leading-tight mt-0.5 tabular-nums">
                          {CONTACT_INFO.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#0095CE] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={CONTACT_INFO.emailHref}
                    className="group flex items-center justify-between gap-4 rounded-xl bg-white/80 hover:bg-white border border-[#0095CE]/15 hover:border-[#0095CE]/40 p-4 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-full bg-[#00477E] group-hover:bg-[#0095CE] text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                        <Mail className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#0095CE]">
                          {t.contact.emailEyebrow}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-[#00477E] leading-tight mt-0.5 truncate">
                          {CONTACT_INFO.emailDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#0095CE] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>

              {/* Subtle Horizontal Divider + Social Media Links */}
              <div className="pt-6 border-t border-[#00477E]/10">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#00477E] mb-3.5">
                  {t.contact.followUsEyebrow}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.contact.facebookAria}
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-white/85 hover:bg-[#00477E] text-[#00477E] hover:text-white border border-[#0095CE]/20 hover:border-[#00477E] px-4 py-2.5 text-sm font-semibold shadow-2xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#EBF5F9] group-hover:bg-[#0095CE] text-[#00477E] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                      <Facebook className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>Facebook</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#0095CE] group-hover:text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.contact.instagramAria}
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-white/85 hover:bg-[#00477E] text-[#00477E] hover:text-white border border-[#0095CE]/20 hover:border-[#00477E] px-4 py-2.5 text-sm font-semibold shadow-2xs transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE]"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#EBF5F9] group-hover:bg-[#0095CE] text-[#00477E] group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-200">
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>Instagram</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#0095CE] group-hover:text-white/90 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      {/* 2. Interactive California Service Areas Split-Card Layout */}
      <section className="bg-[#F4FAFD] border-t border-slate-200/70 py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          {/* Clean Editorial Section Header Outside the Cards */}
          <Reveal className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 mb-10 lg:mb-12">
            <div className="max-w-xl">
              <EyebrowPill tone="light" className="mb-3.5">
                {t.contact.serviceAreasEyebrow}
              </EyebrowPill>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] leading-tight text-balance">
                {t.contact.serviceAreasTitle}
              </h2>
            </div>

            <p className="text-base text-[#4F6D82] leading-relaxed max-w-md lg:text-right">
              {t.contact.serviceAreasSubtitle}
            </p>
          </Reveal>

          {/* 12-Column Equal-Height Split Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left Column: Clean White 6-City Selector Card */}
            <Reveal className="lg:col-span-5 flex">
              <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs flex flex-col justify-between gap-3">
                {t.serviceAreas.map((city) => {
                  const isSelected = city.name === selectedCity;

                  return (
                    <button
                      key={city.id}
                      type="button"
                      onClick={() => setSelectedCity(city.name)}
                      aria-pressed={isSelected}
                      className={`w-full rounded-xl px-4 py-3.5 transition-all duration-200 cursor-pointer flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE] ${
                        isSelected
                          ? 'bg-[#00477E] text-white shadow-xs'
                          : 'bg-slate-50/80 hover:bg-[#EBF5F9] text-[#00477E]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#0095CE] text-white'
                              : 'bg-white border border-slate-200/80 text-[#0095CE]'
                          }`}
                        >
                          <MapPin className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <span
                            className={`block text-sm sm:text-base font-bold leading-tight truncate ${
                              isSelected ? 'text-white' : 'text-[#00477E]'
                            }`}
                          >
                            {city.name}
                          </span>
                          <span
                            className={`block text-xs mt-0.5 truncate ${
                              isSelected ? 'text-[#BCE5F7]' : 'text-[#4F6D82]'
                            }`}
                          >
                            {city.region}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            {/* Right Column: Full-Height Interactive California Map Card */}
            <Reveal delay={0.08} className="lg:col-span-7 flex">
              <CaliforniaMap
                selectedCityName={selectedCity}
                onSelectCity={setSelectedCity}
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
};
