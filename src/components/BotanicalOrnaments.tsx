import React from 'react';

export function BotanicalDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <div className="h-px w-16 sm:w-24 bg-[#DFD6C7]" />
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-[#B68D40] shrink-0"
      >
        <path
          d="M18 2V18M12 7.5C14.5 7.5 16.5 9 18 11C19.5 9 21.5 7.5 24 7.5M5 10C9 10 12.5 12 15 15M31 10C27 10 23.5 12 21 15"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="18" cy="10" r="1.75" fill="currentColor" />
      </svg>
      <div className="h-px w-16 sm:w-24 bg-[#DFD6C7]" />
    </div>
  );
}

export function CrossCrest({ className = '' }: { className?: string }) {
  return (
    <svg
      width="24"
      height="32"
      viewBox="0 0 24 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2V30M5 10H19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="10" r="2.2" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function CornerSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 56C8 30 30 8 56 8"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.55"
      />
      <path
        d="M14 44C14 34 22 28 28 28C28 34 22 44 14 44Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.08"
      />
      <path
        d="M28 28C28 20 36 14 44 14C44 22 36 28 28 28Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.08"
      />
    </svg>
  );
}
