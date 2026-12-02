import React from 'react';
import { WEDDING_DETAILS } from '../data/weddingData';
import { BotanicalDivider } from './BotanicalOrnaments';

export function FamilySection() {
  return (
    <section id="family" className="no-print py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B68D40]">
            With Blessings &amp; Prayers
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#133C2E]">
            Two Families United in Grace
          </h2>
          <p className="mt-4 font-serif italic text-xl text-[#54605B]">
            &ldquo;{WEDDING_DETAILS.scriptures.betrothal.quote}&rdquo;
            <span className="not-italic text-xs font-sans font-medium uppercase tracking-wider text-[#B68D40] ml-2">
              {WEDDING_DETAILS.scriptures.betrothal.reference}
            </span>
          </p>
        </div>

        <BotanicalDivider className="my-10 sm:my-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Groom Family */}
          <div className="bg-[#F2ECE1]/70 border border-[#DFD6C7] rounded-xl p-8 sm:p-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40]">
              The Groom
            </p>
            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#133C2E]">
              {WEDDING_DETAILS.groom.name}
            </h3>
            <div className="mt-5 pt-5 border-t border-[#DFD6C7] space-y-1.5 text-sm sm:text-base text-[#1A2420]">
              <p>{WEDDING_DETAILS.groom.parentage}</p>
              <p className="text-[#54605B]">{WEDDING_DETAILS.groom.houseAndPlace}</p>
            </div>
          </div>

          {/* Bride Family */}
          <div className="bg-[#F2ECE1]/70 border border-[#DFD6C7] rounded-xl p-8 sm:p-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B68D40]">
              The Bride
            </p>
            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-[#133C2E]">
              {WEDDING_DETAILS.bride.name}
            </h3>
            <div className="mt-5 pt-5 border-t border-[#DFD6C7] space-y-1.5 text-sm sm:text-base text-[#1A2420]">
              <p>{WEDDING_DETAILS.bride.parentage}</p>
              <p className="text-[#54605B]">{WEDDING_DETAILS.bride.houseAndPlace}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
