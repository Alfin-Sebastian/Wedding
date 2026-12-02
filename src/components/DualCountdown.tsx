import React, { useEffect, useState } from 'react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(targetISO: string): TimeRemaining {
  const target = new Date(targetISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

interface CountdownBlockProps {
  label: string;
  dateMeta: string;
  targetISO: string;
  accent?: boolean;
}

function CountdownBlock({ label, dateMeta, targetISO, accent = false }: CountdownBlockProps) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() => getTimeRemaining(targetISO));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemaining(getTimeRemaining(targetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetISO]);

  const units = [
    { label: 'Days', value: remaining.days },
    { label: 'Hours', value: remaining.hours },
    { label: 'Minutes', value: remaining.minutes },
    { label: 'Seconds', value: remaining.seconds },
  ];

  return (
    <div
      className={`rounded-lg p-6 sm:p-8 border ${
        accent
          ? 'bg-[#174636] border-[#B68D40]/50'
          : 'bg-[#103327] border-[#FAF7F2]/15'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-6">
        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#FAF7F2]">{label}</h3>
        <span className="text-xs sm:text-sm text-[#D4B26A] font-medium tabular-nums">{dateMeta}</span>
      </div>

      {remaining.isPast ? (
        <div className="py-5 border-t border-[#FAF7F2]/15">
          <p className="font-serif italic text-xl text-[#D4B26A]">
            Celebrated with grace and gratitude.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3 sm:gap-5 pt-5 border-t border-[#FAF7F2]/15">
          {units.map((unit) => (
            <div key={unit.label} className="text-center sm:text-left">
              <div className="font-serif text-3xl sm:text-5xl font-semibold text-[#FAF7F2] tabular-nums leading-none">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="mt-2 text-[11px] sm:text-xs uppercase tracking-widest text-[#DFD6C7]/80">
                {unit.label}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function DualCountdown() {
  const [viewMode, setViewMode] = useState<'both' | 'betrothal' | 'wedding'>('both');

  return (
    <section className="no-print bg-[#133C2E] text-[#FAF7F2] py-14 sm:py-16 border-y border-[#0E2E23]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4B26A]">
              Counting Down Together
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#FAF7F2]">
              Two Sacred Milestones Ahead
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#0E2E23] rounded-lg border border-[#FAF7F2]/10 self-start"
            role="tablist"
            aria-label="Countdown view filter"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'both'}
              onClick={() => setViewMode('both')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'both'
                  ? 'bg-[#B68D40] text-[#133C2E] font-semibold'
                  : 'text-[#DFD6C7] hover:text-[#FAF7F2]'
              }`}
            >
              Both Days
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'betrothal'}
              onClick={() => setViewMode('betrothal')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'betrothal'
                  ? 'bg-[#B68D40] text-[#133C2E] font-semibold'
                  : 'text-[#DFD6C7] hover:text-[#FAF7F2]'
              }`}
            >
              Betrothal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'wedding'}
              onClick={() => setViewMode('wedding')}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'wedding'
                  ? 'bg-[#B68D40] text-[#133C2E] font-semibold'
                  : 'text-[#DFD6C7] hover:text-[#FAF7F2]'
              }`}
            >
              Wedding
            </button>
          </div>
        </div>

        <div
          className={`grid gap-6 ${
            viewMode === 'both' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1 max-w-3xl'
          }`}
        >
          {(viewMode === 'both' || viewMode === 'betrothal') && (
            <CountdownBlock
              label="Betrothal Day"
              dateMeta="Dec 28, 2026 · 11:15 AM IST"
              targetISO="2026-12-28T11:15:00+05:30"
            />
          )}
          {(viewMode === 'both' || viewMode === 'wedding') && (
            <CountdownBlock
              label="Wedding Day"
              dateMeta="Jan 14, 2027 · 11:00 AM IST"
              targetISO="2027-01-14T11:00:00+05:30"
              accent
            />
          )}
        </div>
      </div>
    </section>
  );
}
