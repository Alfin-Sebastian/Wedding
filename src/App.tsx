import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DualCountdown } from './components/DualCountdown';
import { FamilySection } from './components/FamilySection';
import { CeremonySchedule } from './components/CeremonySchedule';
import { InvitationSection } from './components/InvitationSection';
import { ContactFooter } from './components/ContactFooter';
import { InvitationModal } from './components/InvitationModal';
import { ShareModal } from './components/ShareModal';
import { INVITATION_CARD_URL } from './data/weddingData';

export default function App() {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A2420]">
      <Navbar onOpenShare={() => setIsShareOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenInvitation={() => setIsInvitationOpen(true)} />
        <DualCountdown />
        <FamilySection />
        <CeremonySchedule onNotify={showToast} />
        <InvitationSection
          onOpenModal={() => setIsInvitationOpen(true)}
          onNotify={showToast}
        />
      </main>

      <ContactFooter
        onOpenShare={() => setIsShareOpen(true)}
        onOpenInvitation={() => setIsInvitationOpen(true)}
      />

      {/* Interactive Modals */}
      <InvitationModal
        isOpen={isInvitationOpen}
        onClose={() => setIsInvitationOpen(false)}
        onNotify={showToast}
      />

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        onNotify={showToast}
      />

      {/* Clean Printable Card Container */}
      <div className="hidden print-only-card p-6 text-center">
        <img
          src={INVITATION_CARD_URL}
          alt="Wedding Invitation Card for Jibin Philip and Anju Rosmin Jose"
          className="w-full h-auto mx-auto"
        />
      </div>

      {/* Subtle Action Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-lg bg-[#133C2E] text-[#FAF7F2] border border-[#B68D40]/60 shadow-lg text-sm font-medium"
        >
          <CheckCircle2 className="w-4 h-4 text-[#D4B26A] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
