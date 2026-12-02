import React, { useState } from 'react';
import { Download, Expand, Printer, FileImage } from 'lucide-react';
import { INVITATION_CARD_URL, WEDDING_DETAILS } from '../data/weddingData';
import { downloadKeepsakeSchedulePng, downloadOriginalInvitation } from '../utils/invitationExport';

interface InvitationSectionProps {
  onOpenModal: () => void;
  onNotify: (message: string) => void;
}

export function InvitationSection({ onOpenModal, onNotify }: InvitationSectionProps) {
  const [cardError, setCardError] = useState(false);

  const handleDownloadCard = async () => {
    await downloadOriginalInvitation(INVITATION_CARD_URL);
    onNotify('Wedding invitation card downloaded.');
  };

  const handleDownloadKeepsake = () => {
    downloadKeepsakeSchedulePng();
    onNotify('Celebration summary keepsake (PNG) downloaded.');
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="invitation" className="no-print py-16 sm:py-24 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Invitation Card Preview */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl bg-[#F2ECE1] border border-[#DFD6C7] p-4 sm:p-6">
              <div className="relative overflow-hidden rounded-lg border border-[#B68D40]/40 bg-[#FAF7F2] shadow-sm">
                {!cardError ? (
                  <button
                    type="button"
                    onClick={onOpenModal}
                    className="group relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
                    aria-label="Open full-screen marriage invitation card"
                  >
                    <img
                      src={INVITATION_CARD_URL}
                      alt="Official Marriage Invitation Card for Jibin Philip and Anju Rosmin Jose on Thursday, January 14, 2027 at 11 AM at St Xavier's Forane Church, Thrickodithanam"
                      referrerPolicy="no-referrer"
                      onError={() => setCardError(true)}
                      className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#133C2E]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 text-xs font-medium text-[#FAF7F2]">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Click to view full card</span>
                    </div>
                  </button>
                ) : (
                  <div className="p-10 text-center space-y-3">
                    <p className="font-serif italic text-lg text-[#B68D40]">
                      &ldquo;{WEDDING_DETAILS.scriptures.wedding.quote}&rdquo;
                    </p>
                    <p className="font-serif text-3xl text-[#133C2E]">
                      Jibin Philip &amp; Anju Rosmin Jose
                    </p>
                    <p className="text-sm text-[#54605B]">
                      Thursday, Jan 14, 2027 · 11:00 AM · St. Xavier&apos;s Forane Church, Thrickodithanam
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Details & Download Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B68D40]">
                Official Wedding Card
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#133C2E]">
                Marriage Invitation
              </h2>
              <p className="mt-4 text-base text-[#54605B] leading-relaxed">
                View the formal wedding invitation card in full clarity, save a copy directly to your
                phone to share with family, or print a keepsake copy.
              </p>
            </div>

            <div className="py-5 border-y border-[#DFD6C7] space-y-3 text-sm text-[#1A2420]">
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-[#54605B]">Ceremony</span>
                <span className="font-medium text-[#133C2E]">Thursday, January 14, 2027 · 11:00 AM</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-[#54605B]">Church</span>
                <span className="font-medium text-[#133C2E]">
                  St. Xavier&apos;s Forane Church, Thrickodithanam
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <span className="text-[#54605B]">Reception</span>
                <span className="font-medium text-[#133C2E]">To follow at the Church Parish Hall</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadCard}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] text-sm font-semibold bg-[#133C2E] text-[#FAF7F2] rounded-md hover:bg-[#1D5240] active:scale-[0.99] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <Download className="w-4 h-4 text-[#D4B26A]" aria-hidden="true" />
                <span>Download Invitation</span>
              </button>

              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-[#133C2E] border border-[#DFD6C7] bg-[#F2ECE1]/70 rounded-md hover:border-[#B68D40] hover:bg-[#F2ECE1] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <Expand className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
                <span>View Full Card</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadKeepsake}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-[#133C2E] border border-[#DFD6C7] bg-[#FAF7F2] rounded-md hover:border-[#B68D40] hover:bg-[#F2ECE1]/50 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <FileImage className="w-4 h-4 text-[#B68D40]" aria-hidden="true" />
                <span>Save All-Events Card</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium text-[#54605B] hover:text-[#133C2E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40]"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
