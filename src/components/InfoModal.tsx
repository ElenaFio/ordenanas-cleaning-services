import React from 'react';
import { Award, CheckCircle2, Download, FileText, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { InfoModalTopic } from '../types';
import { Button } from './Button';

interface InfoModalProps {
  topic: InfoModalTopic;
  onClose: () => void;
  onRequestQuote: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  topic,
  onClose,
  onRequestQuote,
}) => {
  const { t } = useLanguage();

  if (!topic) return null;

  const data = t.modals[topic];

  const handleDownloadBrochure = () => {
    const blob = new Blob([t.modals.brochureFileContent], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = t.modals.brochureFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E2E]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#BCE3F4] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#00477E] px-6 py-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0095CE] text-white flex items-center justify-center shrink-0">
              {topic === 'brochure' ? (
                <FileText className="w-5 h-5" />
              ) : topic === 'certifications' || topic === 'license' ? (
                <Award className="w-5 h-5" />
              ) : (
                <ShieldCheck className="w-5 h-5" />
              )}
            </div>
            <div>
              <h3
                id="info-modal-title"
                className="text-lg font-bold text-white leading-snug"
              >
                {data.title}
              </h3>
              <p className="text-xs text-[#BCE3F4] mt-0.5">{data.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modals.closeModal}
            className="text-white/80 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <ul className="space-y-3">
            {data.bullets.map((bullet, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#2E485E] leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0095CE] shrink-0 mt-0.5" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[#E5EFF4] flex flex-wrap items-center justify-end gap-3">
            {topic === 'brochure' && (
              <Button
                variant="accent"
                size="sm"
                leftIcon={<Download className="w-4 h-4" />}
                onClick={handleDownloadBrochure}
              >
                {data.actionLabel}
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              showArrow
              onClick={() => {
                onClose();
                onRequestQuote();
              }}
            >
              {t.modals.requestQuote}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
