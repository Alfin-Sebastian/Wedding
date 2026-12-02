import React from 'react';
import { Share2 } from 'lucide-react';

interface NavbarProps {
  onOpenShare: () => void;
}

export function Navbar({ onOpenShare }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#DFD6C7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-serif text-2xl font-semibold tracking-tight text-[#133C2E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
        >
          Jibin &amp; Anju
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#54605B]" aria-label="Primary">
          <a
            href="#top"
            className="hover:text-[#133C2E] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
          >
            Home
          </a>
          <a
            href="#family"
            className="hover:text-[#133C2E] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
          >
            Families
          </a>
          <a
            href="#ceremonies"
            className="hover:text-[#133C2E] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
          >
            Ceremonies
          </a>
          <a
            href="#invitation"
            className="hover:text-[#133C2E] underline-offset-4 hover:underline transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68D40]"
          >
            Invitation
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-medium bg-[#133C2E] text-[#FAF7F2] rounded-md hover:bg-[#1D5240] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
          >
            <Share2 className="w-4 h-4 text-[#D4B26A]" aria-hidden="true" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </header>
  );
}
