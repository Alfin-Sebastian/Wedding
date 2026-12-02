import React, { useEffect, useState } from 'react';
import { Download, Printer, X, ZoomIn, ZoomOut } from 'lucide-react';
import { INVITATION_CARD_URL } from '../data/weddingData';
import { downloadOriginalInvitation } from '../utils/invitationExport';

interface InvitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function InvitationModal({ isOpen, onClose, onNotify }: InvitationModalProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    await downloadOriginalInvitation(INVITATION_CARD_URL);
    onNotify('Wedding invitation card downloaded.');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0D2A20]/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invitation-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-xl bg-[#FAF7F2] border border-[#DFD6C7] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#DFD6C7] bg-[#F2ECE1]/70">
          <div>
            <h2 id="invitation-modal-title" className="font-serif text-xl sm:text-2xl font-medium text-[#133C2E]">
              Wedding Invitation Card
            </h2>
            <p className="text-xs text-[#54605B]">
              Thursday, January 14, 2027 · 11:00 AM · Thrickodithanam
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#133C2E] border border-[#DFD6C7] bg-[#FAF7F2] rounded-md hover:border-[#B68D40] transition-colors cursor-pointer"
              aria-label={zoomed ? 'Fit card to screen' : 'Zoom in on card'}
            >
              {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{zoomed ? 'Fit View' : 'Zoom'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-semibold bg-[#133C2E] text-[#FAF7F2] rounded-md hover:bg-[#1D5240] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#D4B26A]" aria-hidden="true" />
              <span>Download</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium text-[#133C2E] border border-[#DFD6C7] bg-[#FAF7F2] rounded-md hover:border-[#B68D40] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close invitation viewer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#54605B] hover:text-[#133C2E] hover:bg-[#DFD6C7]/40 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 sm:p-6 bg-[#E9E1D4] flex items-start justify-center">
          <img
            src={INVITATION_CARD_URL}
            alt="Full Marriage Invitation Card for Jibin Philip and Anju Rosmin Jose"
            referrerPolicy="no-referrer"
            className={`rounded-md shadow-md transition-all duration-200 ${
              zoomed ? 'w-full max-w-none' : 'max-h-[70vh] w-auto object-contain'
            }`}
          />
        </div>
      </div>
    </div>
  );
}
