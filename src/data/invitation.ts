export const ASSETS = {
  sky: "/assets/images/shiv-sky.jpg",
  kailash: "/assets/images/shiv-kailash.jpg",
  card: "/assets/images/shiv-card.webp",
  hand: "/assets/images/shiv-hand.webp",
  foot: "/assets/images/shiv-parvati-step.webp",
  music: "/assets/audio/piya-ghar-aavenge.mp3",
  moments: [1, 2, 3, 4].map((n) => `/assets/images/m${n}.jpg`),
};

export const TEXT_SHADOW =
  "0 0 14px rgba(255,250,252,.95), 0 0 3px rgba(255,250,252,.9)";

/** 18 Feb 2027, 11:00 IST: the wedding ceremony (matches the calendar link in the reference). */
export const WEDDING_AT = new Date("2027-02-18T11:00:00+05:30");

export interface EventInfo {
  title: string;
  tagline?: string;
  weekday: string;
  day: string;
  monthTime: string;
  venue: string;
  address: string;
  dress?: string;
  /** Google Calendar UTC stamps */
  start: string;
  end: string;
}

export const EVENTS: EventInfo[] = [
  {
    title: "Haldi",
    tagline: "A morning of turmeric, marigolds and laughter",
    weekday: "Tuesday",
    day: "16",
    monthTime: "February 2027 · 10:00 am",
    venue: "Mishra Niwas",
    address: "Lanka, Varanasi, Uttar Pradesh 221005",
    dress: "Yellows",
    start: "20270216T043000Z",
    end: "20270216T073000Z",
  },
  {
    title: "Sangeet",
    tagline: "An evening of music and dance",
    weekday: "Wednesday",
    day: "17",
    monthTime: "February 2027 · 7:00 pm",
    venue: "Ganga Darshan Lawns",
    address: "Assi Ghat Road, Varanasi, Uttar Pradesh 221005",
    start: "20270217T133000Z",
    end: "20270217T163000Z",
  },
  {
    title: "Wedding",
    tagline: "Seven vows before the sacred fire",
    weekday: "Thursday",
    day: "18",
    monthTime: "February 2027 · 11:00 am",
    venue: "Kashi Vivah Mandap",
    address: "Dashashwamedh Road, Varanasi, Uttar Pradesh 221001",
    start: "20270218T053000Z",
    end: "20270218T083000Z",
  },
  {
    title: "Reception",
    weekday: "Thursday",
    day: "18",
    monthTime: "February 2027 · 7:30 pm",
    venue: "The Ramada Plaza",
    address: "The Mall, Cantonment, Varanasi, Uttar Pradesh 221002",
    dress: "Evening formal",
    start: "20270218T140000Z",
    end: "20270218T170000Z",
  },
];

export const mapsUrl = (e: EventInfo) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e.venue}, ${e.address}`)}`;

export const calendarUrl = (e: EventInfo) => {
  const p = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.title} · Rudra & Gauri`,
    dates: `${e.start}/${e.end}`,
    location: `${e.venue}, ${e.address}`,
  });
  return `https://calendar.google.com/calendar/render?${p.toString()}`;
};
