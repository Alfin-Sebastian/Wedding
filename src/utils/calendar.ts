import { Ceremony } from '../data/weddingData';

function toCalendarUtcStamp(isoString: string): string {
  const date = new Date(isoString);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function getGoogleCalendarUrl(ceremony: Ceremony): string {
  const dates = `${toCalendarUtcStamp(ceremony.startISO)}/${toCalendarUtcStamp(ceremony.endISO)}`;
  const location = `${ceremony.venueName}, ${ceremony.venueLocality}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Jibin & Anju — ${ceremony.title}`,
    dates,
    details: ceremony.calendarDescription,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(ceremony: Ceremony): void {
  const start = toCalendarUtcStamp(ceremony.startISO);
  const end = toCalendarUtcStamp(ceremony.endISO);
  const stamp = toCalendarUtcStamp(new Date().toISOString());
  const location = `${ceremony.venueName}, ${ceremony.venueLocality}`;

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Jibin & Anju Wedding//Celebration Calendar//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ceremony.id}-jibin-anju-2027@celebration`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`Jibin & Anju — ${ceremony.title}`)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(ceremony.calendarDescription)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Jibin-Anju-${ceremony.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
