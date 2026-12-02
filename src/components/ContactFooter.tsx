import React from 'react';
import { Share2, FileText } from 'lucide-react';
import { BotanicalDivider } from './BotanicalOrnaments';

interface ContactFooterProps {
  onOpenShare: () => void;
  onOpenInvitation: () => void;
}

export function ContactFooter({ onOpenShare, onOpenInvitation }: ContactFooterProps) {
  return (
    <footer className="no-print bg-[#133C2E] text-[#FAF7F2] pt-14 pb-12 border-t border-[#0E2E23]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-10 border-b border-[#FAF7F2]/15">
          <div className="space-y-3 max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4B26A]">
              With Gratitude &amp; Joy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#FAF7F2]">
              We Look Forward to Celebrating Together
            </h2>
            <p className="text-sm text-[#DFD6C7] leading-relaxed">
              Your prayers and gracious presence are all we ask for as we begin this new chapter
              together.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenShare}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-xs font-semibold bg-[#B68D40] text-[#133C2E] rounded-md hover:bg-[#D4B26A] transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>Share Website</span>
            </button>
            <button
              type="button"
              onClick={onOpenInvitation}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-xs font-medium text-[#FAF7F2] border border-[#FAF7F2]/25 rounded-md hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[#D4B26A]" aria-hidden="true" />
              <span>View Invitation</span>
            </button>
          </div>
        </div>

        <BotanicalDivider className="my-8 opacity-40" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DFD6C7]/80">
          <p className="font-serif text-base text-[#FAF7F2]">
            Jibin Philip &amp; Anju Rosmin Jose
          </p>
          <p className="tabular-nums">
            Betrothal Dec 28, 2026 · Wedding Jan 14, 2027
          </p>
        </div>
      </div>
    </footer>
  );
}
