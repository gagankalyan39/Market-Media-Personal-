export interface LoveReason {
  id: string;
  tag: string;
  title: string;
  body: string;
}

export interface LoveMoment {
  id: string;
  dateLabel: string;
  title: string;
  note: string;
}

export interface LoveLetterData {
  recipient: string;
  sender: string;
  body: string;
}

export const DEFAULT_SINCE_DATE = "2024-02-14";

export const DEFAULT_LETTER: LoveLetterData = {
  recipient: "My Favorite Person",
  sender: "Always Yours",
  body: "In a world that moves far too quickly, you are the quiet warmth I look forward to at the end of every day. Thank you for turning ordinary mornings into small celebrations, and for holding space for every dream we have yet to live.",
};

export const DEFAULT_REASONS: LoveReason[] = [
  {
    id: "r-1",
    tag: "Presence",
    title: "The calm in your voice",
    body: "Even on the loudest days, hearing you speak feels like stepping into a sunlit room with all the windows open.",
  },
  {
    id: "r-2",
    tag: "Kindness",
    title: "How deeply you notice",
    body: "You remember the smallest details—how I take my coffee, the songs I hum, and the quiet things left unsaid.",
  },
  {
    id: "r-3",
    tag: "Laughter",
    title: "Our shared inside jokes",
    body: "A single glance across a crowded room is enough to make us laugh before anyone else knows why.",
  },
  {
    id: "r-4",
    tag: "Courage",
    title: "Your gentle honesty",
    body: "You make honesty feel safe, growth feel effortless, and home feel like a person instead of a place.",
  },
  {
    id: "r-5",
    tag: "Wonder",
    title: "How you see beauty everywhere",
    body: "Whether it is golden hour light on brick walls or rain against the glass, you teach me to pause and look twice.",
  },
];

export const DEFAULT_MOMENTS: LoveMoment[] = [
  {
    id: "m-1",
    dateLabel: "Chapter I · First Hello",
    title: "Where time quietly shifted",
    note: "A conversation meant to last ten minutes stretched past sunset, and neither of us checked the clock once.",
  },
  {
    id: "m-2",
    dateLabel: "Chapter II · Rainy Evening",
    title: "Two coffees & an umbrella",
    note: "Walking home under one shared umbrella while laughing at how soaked our shoes had already gotten.",
  },
  {
    id: "m-3",
    dateLabel: "Chapter III · Golden Hour",
    title: "Music on the balcony",
    note: "Trading favorite tracks as the skyline turned rose-gold, realizing comfort had found a new name.",
  },
  {
    id: "m-4",
    dateLabel: "Chapter IV · Today & Beyond",
    title: "Every small ordinary day",
    note: "Grocery runs, handwritten notes on the counter, and building a life stitched together with quiet devotion.",
  },
];

export const AFFECTION_WHISPERS: string[] = [
  "You are my favorite place to return to.",
  "Every heartbeat carries a little thank-you for you.",
  "Still falling for the way you smile.",
  "Today, tomorrow, and every quiet morning between.",
  "Love looks like choosing you in the small moments.",
];
