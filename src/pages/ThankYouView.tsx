import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { ContactSubmission } from '../types';
import { Button } from '../components/Button';
import { REFINED_EASE } from '../components/MotionPrimitives';

interface ThankYouViewProps {
  submission: ContactSubmission | null;
  onBackHome: () => void;
}

export const ThankYouView: React.FC<ThankYouViewProps> = ({
  submission,
  onBackHome,
}) => {
  const { t } = useLanguage();

  const resolvedServiceTitle = submission?.service
    ? ([...t.standardServices, ...t.specializedServices].find(
        (s) => s.id === submission.service
      )?.title ?? submission.service)
    : '';

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.36, ease: REFINED_EASE }}
          className="max-w-[460px] mx-auto rounded-2xl overflow-hidden shadow-lg border border-slate-200/80"
        >
          {/* Top Navy Half with Checkmark Badge */}
          <div className="bg-[#00477E] py-14 sm:py-16 flex items-center justify-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.12, ease: REFINED_EASE }}
              className="w-16 h-16 rounded-full border-[3px] border-white flex items-center justify-center"
            >
              <Check className="w-8 h-8 text-white stroke-[2.75]" />
            </motion.div>
          </div>

          {/* Bottom Cyan Half */}
          <div className="bg-[#0095CE] px-8 py-10 sm:py-12 text-center text-white">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
              {t.thankYou.title}
            </h1>
            <p className="text-base text-[#E6F7FD] leading-relaxed max-w-xs mx-auto mb-8">
              {submission?.firstName
                ? t.thankYou.messageWithService(
                    resolvedServiceTitle,
                    submission.firstName
                  )
                : t.thankYou.messageDefault}
            </p>

            <Button
              variant="primary"
              size="md"
              ringOffset="cyan"
              showArrow
              onClick={onBackHome}
            >
              {t.thankYou.backHome}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
