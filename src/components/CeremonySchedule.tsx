import React, { useState } from 'react';
import { CalendarPlus, ChevronDown, Download, ExternalLink, MapPin } from 'lucide-react';
import { CEREMONIES, Ceremony } from '../data/weddingData';
import { downloadIcsFile, getGoogleCalendarUrl, getGoogleMapsUrl } from '../utils/calendar';

interface CeremonyScheduleProps {
  onNotify: (message: string) => void;
}

export function CeremonySchedule({ onNotify }: CeremonyScheduleProps) {
  const [openCalendarId, setOpenCalendarId] = useState<string | null>(null);

  const handleDownloadIcs = (ceremony: Ceremony) => {
    downloadIcsFile(ceremony);
    setOpenCalendarId(null);
    onNotify(`Calendar invite downloaded for ${ceremony.title}.`);
  };

  return (
    <section id="ceremonies" className="no-print py-16 sm:py-24 bg-[#F2ECE1]/60 border-y border-[#DFD6C7]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B68D40]">
              Celebration Itinerary
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#133C2E]">
              Ceremonies &amp; Venue Guide
            </h2>
          </div>
          <p className="text-sm text-[#54605B] max-w-sm">
            Save any ceremony directly to your calendar or open turn-by-turn directions in Google Maps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch max-w-5xl mx-auto">
          {CEREMONIES.map((ceremony) => {
            const isFeatured = Boolean(ceremony.featured);
            const isMenuOpen = openCalendarId === ceremony.id;

            return (
              <article
                key={ceremony.id}
                className={`relative flex flex-col justify-between rounded-xl p-7 sm:p-8 border transition-transform duration-200 ${
                  isFeatured
                    ? 'bg-[#133C2E] text-[#FAF7F2] border-[#133C2E]'
                    : 'bg-[#FAF7F2] text-[#1A2420] border-[#DFD6C7]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-xs tracking-wider uppercase">
                    <span className={isFeatured ? 'text-[#D4B26A] font-semibold' : 'text-[#B68D40] font-semibold'}>
                      {ceremony.indexLabel}. {ceremony.dayOfWeek}
                    </span>
                    <span className={`tabular-nums ${isFeatured ? 'text-[#DFD6C7]' : 'text-[#54605B]'}`}>
                      {ceremony.displayTime}
                    </span>
                  </div>

                  <h3
                    className={`mt-4 font-serif text-3xl font-medium leading-tight ${
                      isFeatured ? 'text-[#FAF7F2]' : 'text-[#133C2E]'
                    }`}
                  >
                    {ceremony.title}
                  </h3>

                  <p className={`mt-1 text-sm ${isFeatured ? 'text-[#DFD6C7]' : 'text-[#54605B]'}`}>
                    {ceremony.subtitle}
                  </p>

                  <div
                    className={`mt-6 pt-6 border-t space-y-4 ${
                      isFeatured ? 'border-[#FAF7F2]/15' : 'border-[#DFD6C7]'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs uppercase tracking-wider ${
                          isFeatured ? 'text-[#D4B26A]' : 'text-[#B68D40]'
                        }`}
                      >
                        Date &amp; Time
                      </p>
                      <p className="mt-1 font-medium tabular-nums">
                        {ceremony.displayDate} · {ceremony.displayTime}
                      </p>
                    </div>

                    <div>
                      <p
                        className={`text-xs uppercase tracking-wider ${
                          isFeatured ? 'text-[#D4B26A]' : 'text-[#B68D40]'
                        }`}
                      >
                        Venue
                      </p>
                      <p className="mt-1 font-medium">{ceremony.venueName}</p>
                      <p className={`text-sm ${isFeatured ? 'text-[#DFD6C7]' : 'text-[#54605B]'}`}>
                        {ceremony.venueLocality}
                      </p>
                    </div>

                    <p className={`text-sm leading-relaxed ${isFeatured ? 'text-[#DFD6C7]' : 'text-[#54605B]'}`}>
                      {ceremony.receptionNote}
                    </p>
                  </div>
                </div>

                {/* Venue Actions */}
                <div
                  className={`mt-8 pt-6 border-t flex flex-wrap items-center gap-3 ${
                    isFeatured ? 'border-[#FAF7F2]/15' : 'border-[#DFD6C7]'
                  }`}
                >
                  <a
                    href={getGoogleMapsUrl(ceremony.mapsQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40] ${
                      isFeatured
                        ? 'bg-[#B68D40] text-[#133C2E] hover:bg-[#D4B26A]'
                        : 'bg-[#133C2E] text-[#FAF7F2] hover:bg-[#1D5240]'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
                  </a>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenCalendarId(isMenuOpen ? null : ceremony.id)}
                      aria-expanded={isMenuOpen}
                      className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-xs font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B68D40] ${
                        isFeatured
                          ? 'border-[#FAF7F2]/25 text-[#FAF7F2] hover:bg-[#FAF7F2]/10'
                          : 'border-[#DFD6C7] text-[#133C2E] bg-[#F2ECE1]/60 hover:border-[#B68D40]'
                      }`}
                    >
                      <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Add to Calendar</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isMenuOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isMenuOpen && (
                      <div className="absolute left-0 bottom-full mb-2 w-52 rounded-lg bg-[#FAF7F2] text-[#1A2420] border border-[#DFD6C7] shadow-lg py-1.5 z-20">
                        <a
                          href={getGoogleCalendarUrl(ceremony)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenCalendarId(null)}
                          className="flex items-center justify-between px-4 py-2.5 text-xs font-medium text-[#133C2E] hover:bg-[#F2ECE1] transition-colors"
                        >
                          <span>Google Calendar</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#54605B]" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDownloadIcs(ceremony)}
                          className="w-full flex items-center justify-between px-4 py-2.5 text-xs font-medium text-[#133C2E] hover:bg-[#F2ECE1] transition-colors cursor-pointer text-left"
                        >
                          <span>Apple / Outlook (.ics)</span>
                          <Download className="w-3.5 h-3.5 text-[#54605B]" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
