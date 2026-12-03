import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { ServiceItem } from '../types';
import { REFINED_EASE } from './MotionPrimitives';

interface ServiceSelectGroup {
  label: string;
  items: ServiceItem[];
}

interface ServiceSelectProps {
  id: string;
  value: string;
  placeholder: string;
  groups: ServiceSelectGroup[];
  hasError?: boolean;
  onChange: (serviceId: string) => void;
}

export const ServiceSelect: React.FC<ServiceSelectProps> = ({
  id,
  value,
  placeholder,
  groups,
  hasError = false,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();

  const flatOptions = useMemo(
    () => groups.flatMap((group) => group.items),
    [groups]
  );

  const selectedOption = useMemo(
    () => flatOptions.find((item) => item.id === value) ?? null,
    [flatOptions, value]
  );

  // Close on outside click/tap
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isOpen]);

  // Close on Escape key anywhere while open and restore trigger focus
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
      } else if (event.key === 'Tab') {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Keep keyboard-highlighted item scrolled into view
  useEffect(() => {
    if (!isOpen || highlightedIndex < 0) return;
    optionRefs.current[highlightedIndex]?.scrollIntoView({
      block: 'nearest',
    });
  }, [isOpen, highlightedIndex]);

  const openDropdown = () => {
    const selectedIdx = flatOptions.findIndex((item) => item.id === value);
    setHighlightedIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setIsOpen(true);
  };

  const handleSelect = (serviceId: string) => {
    onChange(serviceId);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        openDropdown();
      } else {
        setHighlightedIndex((prev) =>
          prev < flatOptions.length - 1 ? prev + 1 : 0
        );
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        openDropdown();
      } else {
        setHighlightedIndex((prev) =>
          prev > 0 ? prev - 1 : flatOptions.length - 1
        );
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (isOpen && highlightedIndex >= 0 && flatOptions[highlightedIndex]) {
        e.preventDefault();
        handleSelect(flatOptions[highlightedIndex].id);
      } else if (!isOpen) {
        e.preventDefault();
        openDropdown();
      }
    }
  };

  let runningIndex = -1;

  return (
    <div ref={containerRef} className="relative">
      {/* Hidden input for standard form state compatibility */}
      <input type="hidden" name="service" value={value} />

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => (isOpen ? setIsOpen(false) : openDropdown())}
        onKeyDown={handleTriggerKeyDown}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-left flex items-center justify-between gap-2 transition-all duration-200 cursor-pointer focus:outline-none ${
          isOpen
            ? 'border-[#0095CE] ring-2 ring-[#0095CE] bg-white'
            : hasError
            ? 'border-red-500 bg-red-50/40 focus:ring-2 focus:ring-[#0095CE]'
            : 'border-slate-200/80 bg-white hover:border-[#0095CE] focus:ring-2 focus:ring-[#0095CE]'
        }`}
      >
        <span
          className={`truncate ${
            selectedOption
              ? 'text-[#00477E] font-medium'
              : 'text-[#8FB9CE]'
          }`}
        >
          {selectedOption ? selectedOption.title : placeholder}
        </span>

        <ChevronDown
          className={`w-4 h-4 text-[#0095CE] shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-labelledby={id}
            initial={{ opacity: 0, y: -4, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.16, ease: REFINED_EASE }}
            className="absolute left-0 right-0 top-full mt-2 rounded-2xl bg-white border border-slate-200/90 shadow-xl py-2 max-h-72 overflow-y-auto z-50 custom-thin-scrollbar"
          >
            {groups.map((group) => (
              <div key={group.label} role="group" aria-label={group.label}>
                <div
                  role="presentation"
                  className="px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-slate-50/70 select-none"
                >
                  {group.label}
                </div>

                {group.items.map((item) => {
                  runningIndex += 1;
                  const currentIdx = runningIndex;
                  const isSelected = value === item.id;
                  const isHighlighted = highlightedIndex === currentIdx;

                  return (
                    <button
                      key={item.id}
                      ref={(el) => {
                        optionRefs.current[currentIdx] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setHighlightedIndex(currentIdx)}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full px-4 py-2.5 text-sm text-left transition-colors flex items-center justify-between gap-3 cursor-pointer focus:outline-none ${
                        isSelected
                          ? 'bg-[#EBF5F9]/70 font-semibold text-[#00477E]'
                          : isHighlighted
                          ? 'bg-[#EBF5F9] text-[#00477E]'
                          : 'text-slate-700 hover:bg-[#EBF5F9] hover:text-[#00477E]'
                      }`}
                    >
                      <span className="truncate">{item.title}</span>
                      {isSelected && (
                        <Check
                          className="w-4 h-4 text-[#0095CE] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
