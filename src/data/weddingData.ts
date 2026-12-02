export interface Ceremony {
  id: 'betrothal' | 'wedding';
  indexLabel: string;
  title: string;
  subtitle: string;
  dayOfWeek: string;
  displayDate: string;
  displayTime: string;
  startISO: string;
  endISO: string;
  venueName: string;
  venueLocality: string;
  receptionNote: string;
  mapsQuery: string;
  calendarDescription: string;
  featured?: boolean;
}

export const COUPLE_PHOTO_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-02_at_9.29.58_PM_84698cd9.jpeg';

export const INVITATION_CARD_URL =
  '/assets/aistudio/WhatsApp_Image_2026-12-02_at_9.30.11_PM_2367cc05.jpeg';

export const WEDDING_DETAILS = {
  coupleShort: 'Jibin & Anju',
  groom: {
    name: 'Jibin Philip',
    parentage: 'S/o Mr. Philip Thomas & Mrs. Jincy Philip',
    houseAndPlace: 'Kizhakekara (H), Changanassery',
  },
  bride: {
    name: 'Anju Rosmin Jose',
    parentage: 'D/o Mr. Jose Paul & Late Lovely Joseph',
    houseAndPlace: 'Chundattu (H), Paingottoor P.O.',
  },
  scriptures: {
    wedding: {
      quote: 'Therefore what God has joined together, let no one separate.',
      reference: 'Mark 10:9',
    },
    betrothal: {
      quote: 'He has made everything beautiful in its time.',
      reference: 'Ecclesiastes 3:11',
    },
  },
};

export const CEREMONIES: Ceremony[] = [
  {
    id: 'betrothal',
    indexLabel: '01',
    title: 'Betrothal Ceremony',
    subtitle: 'Sacred Promise & Parish Reception',
    dayOfWeek: 'Monday',
    displayDate: 'December 28, 2026',
    displayTime: '11:15 AM',
    startISO: '2026-12-28T11:15:00+05:30',
    endISO: '2026-12-28T14:30:00+05:30',
    venueName: "St. John's the Baptist Church",
    venueLocality: 'Kaloor',
    receptionNote: 'Reception to follow at the Church Parish Hall.',
    mapsQuery: "St. John's the Baptist Church, Kaloor",
    calendarDescription:
      "Betrothal of Anju Rosmin Jose & Jibin Philip at St. John's the Baptist Church, Kaloor, followed by reception at the Church Parish Hall.",
  },
  {
    id: 'wedding',
    indexLabel: '02',
    title: 'Wedding Ceremony',
    subtitle: 'Holy Matrimony & Reception',
    dayOfWeek: 'Thursday',
    displayDate: 'January 14, 2027',
    displayTime: '11:00 AM',
    startISO: '2027-01-14T11:00:00+05:30',
    endISO: '2027-01-14T15:00:00+05:30',
    venueName: "St. Xavier's Forane Church",
    venueLocality: 'Thrickodithanam',
    receptionNote: 'Reception to follow at the Church Parish Hall.',
    mapsQuery: "St. Xavier's Forane Church, Thrickodithanam",
    calendarDescription:
      "Wedding ceremony of Jibin Philip & Anju Rosmin Jose at St. Xavier's Forane Church, Thrickodithanam, followed by reception at the Church Parish Hall.",
    featured: true,
  },
];
