import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  onClick?: () => void;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', onClick }) => {
  const isDark = variant === 'dark';

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0095CE] rounded-lg py-1 cursor-pointer whitespace-nowrap shrink-0"
      aria-label="Ordenana's Cleaning Services Home"
    >
      <svg
        width="40"
        height="36"
        viewBox="0 0 44 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Handle and floor buffer silhouette inspired by the brand mark */}
        <path
          d="M27.5 4.5L32.5 8.5L22.5 23.5"
          stroke={isDark ? '#4CC3F0' : '#00477E'}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 6.5L34.5 5.2"
          stroke={isDark ? '#4CC3F0' : '#0095CE'}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="18"
          cy="29.5"
          rx="12.5"
          ry="5.5"
          fill={isDark ? '#0095CE' : '#00477E'}
        />
        <ellipse
          cx="18"
          cy="27.5"
          rx="11"
          ry="4.2"
          fill={isDark ? '#58CBF5' : '#0095CE'}
        />
        <circle cx="18" cy="26.5" r="3" fill="#FFFFFF" opacity="0.9" />
        {/* Sparkles */}
        <path
          d="M9 14L10.3 17.2L13.5 18.5L10.3 19.8L9 23L7.7 19.8L4.5 18.5L7.7 17.2L9 14Z"
          fill={isDark ? '#58CBF5' : '#0095CE'}
        />
        <path
          d="M35 19L35.9 21.1L38 22L35.9 22.9L35 25L34.1 22.9L32 22L34.1 21.1L35 19Z"
          fill={isDark ? '#9AE1FA' : '#00477E'}
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`text-lg font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-[#00477E]'
          }`}
        >
          Ordenana&apos;s
        </span>
        <span
          className={`text-[9px] font-semibold tracking-[0.16em] uppercase mt-0.5 ${
            isDark ? 'text-[#58CBF5]' : 'text-[#0095CE]'
          }`}
        >
          Cleaning Services
        </span>
      </span>
    </button>
  );
};
