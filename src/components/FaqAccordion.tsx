import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';
import { EyebrowPill } from './EyebrowPill';
import { REFINED_EASE, Reveal } from './MotionPrimitives';

interface FaqAccordionProps {
  onContactClick: () => void;
  surface?: 'white' | 'ice';
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  onContactClick,
  surface = 'ice',
}) => {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string>(t.faq.items[0]?.id ?? '');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      className={`${
        surface === 'ice' ? 'bg-[#F4FAFD]' : 'bg-white'
      } py-16 lg:py-24 border-t border-slate-200/80`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sticky Header & CTA Column */}
          <Reveal className="lg:col-span-5 space-y-4">
            <EyebrowPill tone="light">{t.faq.eyebrow}</EyebrowPill>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#00477E] text-balance">
              {t.faq.title}
            </h2>
            <p className="text-base text-[#4F6D82] leading-relaxed max-w-md">
              {t.faq.subtitle}
            </p>

            <div className="pt-2">
              <p className="text-sm text-[#4F6D82] mb-2.5">{t.faq.prompt}</p>
              <Button
                variant="secondary"
                size="sm"
                ringOffset={surface === 'ice' ? 'ice' : 'white'}
                showArrow
                onClick={onContactClick}
              >
                {t.faq.cta}
              </Button>
            </div>
          </Reveal>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 space-y-3.5">
            {t.faq.items.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <div
                    className={`rounded-2xl border transition-colors duration-200 bg-white ${
                      isOpen
                        ? 'border-[#0095CE] shadow-sm'
                        : 'border-slate-200/80 hover:border-[#8FD0EC]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE] rounded-2xl"
                    >
                      <div className="pr-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#0095CE] block mb-1">
                          {item.topic}
                        </span>
                        <span className="text-base sm:text-lg font-semibold text-[#00477E] leading-snug block">
                          {item.question}
                        </span>
                      </div>

                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25, ease: REFINED_EASE }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
                          isOpen
                            ? 'bg-[#0095CE] text-white'
                            : 'bg-[#EBF5F9] text-[#00477E]'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${item.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: REFINED_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 sm:px-6 pb-5 pt-2 border-t border-slate-100">
                            <p className="text-base text-[#4B687D] leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
