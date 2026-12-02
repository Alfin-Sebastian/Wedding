import React, { useState } from 'react';
import { Calendar, FileText, Heart } from 'lucide-react';
import { COUPLE_PHOTO_URL, WEDDING_DETAILS } from '../data/weddingData';
import { CrossCrest, CornerSprig } from './BotanicalOrnaments';

interface HeroSectionProps {
  onOpenInvitation: () => void;
}

export function HeroSection({ onOpenInvitation }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="top" className="no-print relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2 sm:py-6">
            <div>
              <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-[#54605B] tracking-wide mb-6">
                <CrossCrest className="w-4 h-5 text-[#B68D40] shrink-0" />
                <span>Together with their families</span>
                <span aria-hidden="true" className="text-[#B68D40]">·</span>
                <span>Changanassery &amp; Paingottoor</span>
              </div>

              <h1
                className="font-serif font-medium text-[#133C2E] leading-[1.06] tracking-tight"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4.35rem)' }}
              >
                Jibin Philip
                <span className="block font-serif italic font-normal text-[#B68D40] my-1 sm:my-2 text-[0.72em]">
                  &amp;
                </span>
                Anju Rosmin Jose
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#54605B] leading-relaxed max-w-xl">
                Joyfully invite you, with prayers and warm regards, to share in the blessing of their
                Betrothal and Holy Matrimony.
              </p>

              {/* Unboxed Milestone Summary */}
              <div className="mt-8 pt-6 border-t border-[#DFD6C7] grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#B68D40]">
                    Betrothal Ceremony
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#133C2E] tabular-nums">
                    Dec 28, 2026 · 11:15 AM
                  </p>
                  <p className="mt-0.5 text-sm text-[#54605B]">
                    St. John&apos;s the Baptist Church, Kaloor
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#B68D40]">
                    Wedding Ceremony
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#133C2E] tabular-nums">
                    Jan 14, 2027 · 11:00 AM
                  </p>
                  <p className="mt-0.5 text-sm text-[#54605B]">
                    St. Xavier&apos;s Forane Church, Thrickodithanam
                  </p>
                </div>
              </div>

              {/* Primary CTA + Secondary Link */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenInvitation}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[44px] text-sm font-semibold bg-[#133C2E] text-[#FAF7F2] rounded-md hover:bg-[#1D5240] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
                >
                  <FileText className="w-4 h-4 text-[#D4B26A]" aria-hidden="true" />
                  <span>View &amp; Download Invitation</span>
                </button>

                <a
                  href="#ceremonies"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-medium text-[#133C2E] border border-[#DFD6C7] bg-[#F2ECE1]/70 rounded-md hover:border-[#B68D40] hover:bg-[#F2ECE1] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
                >
                  <Calendar className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
                  <span>Ceremony Schedule</span>
                </a>
              </div>
            </div>

            {/* Scripture Verse Anchor */}
            <blockquote className="mt-10 pt-6 border-t border-[#DFD6C7] max-w-xl">
              <p className="font-serif italic text-lg sm:text-xl text-[#1A2420]">
                &ldquo;{WEDDING_DETAILS.scriptures.wedding.quote}&rdquo;
              </p>
              <footer className="mt-1 text-xs font-medium tracking-wider uppercase text-[#54605B]">
                {WEDDING_DETAILS.scriptures.wedding.reference}
              </footer>
            </blockquote>
          </div>

          {/* Right Couple Portrait Column */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-[440px] sm:min-h-[540px] rounded-xl overflow-hidden bg-[#133C2E] border border-[#DFD6C7] p-2.5 sm:p-3">
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#F2ECE1]">
                {!imageError ? (
                  <img
                    src={COUPLE_PHOTO_URL}
                    alt="Jibin Philip and Anju Rosmin Jose smiling together outdoors with a pink floral bouquet"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full min-h-[420px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-[#133C2E] to-[#0E2E23] text-[#FAF7F2]">
                    <Heart className="w-10 h-10 text-[#D4B26A] mb-3" aria-hidden="true" />
                    <p className="font-serif text-3xl">Jibin &amp; Anju</p>
                    <p className="mt-2 text-sm text-[#DFD6C7]">Dec 28, 2026 · Jan 14, 2027</p>
                  </div>
                )}

                {/* Subtle botanical corner accent */}
                <CornerSprig className="absolute top-2 left-2 text-[#FAF7F2] pointer-events-none opacity-80" />

                {/* Measured scrim caption at bottom */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2A20]/85 via-[#0D2A20]/40 to-transparent pt-16 pb-4 px-5">
                  <p className="font-serif text-xl sm:text-2xl text-[#FAF7F2] tracking-wide">
                    Jibin &amp; Anju
                  </p>
                  <p className="text-xs text-[#DFD6C7] tracking-wider uppercase mt-0.5">
                    With Gratitude &amp; Joy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
