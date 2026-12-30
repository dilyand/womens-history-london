// The tour's identity and wording. The route and its writing are in tour.js.
// After editing, run `npm run gen && npm run check`.

export const config = {
  slug: "womens-history-london",             // storage key and cache names come from this
  site: "https://www.womenshistorylondon.uk", // no trailing slash
  port: 4182,                         // one port per tour: saved progress and caches belong to the address

  shortName: "Women's History",
  tagLabel: "History tour",
  docTitle: "Women's History London",         // browser tab, after the page name
  siteName: "Women's History London",         // the same, on the plain pages search engines read
  homeTitle: "Women's History London · walking tour",
  pageTitle: "Women's History London: a self-guided walking tour",
  tripName: "Women's History London: self-guided walking tour",
  description: "A free self-guided tour of women's history in London: eight stops from the suffragettes' own parliament to the Feminist Library, built for your phone.",
  summary: "In 1907 the suffragettes held a Women's Parliament a short walk from the real one. This tour follows the campaign for the vote through Westminster, then crosses London to the Vagina Museum and the Feminist Library, where the argument carries on.",
  llmsSummary: "A free, phone-first guide to women's history in London, from the campaign for the vote to today, with directions, what to look for, background and opening information at each stop.",
  touristType: "People interested in women's history",

  year: 2026,
  author: "Dilyan Damyanov",
  repo: "https://github.com/dilyand/womens-history-london",
  reportEmail: "reports@womenshistorylondon.uk", // public: where "Report a problem" sends to
  notAffiliated: "the National Portrait Gallery, LSE, the Vagina Museum, the Feminist Library or any of the places it mentions",
  analytics: true,
  allowWords: [],                     // words the leftover check would otherwise reject

  // `light` must give white text a contrast of at least 4.5:1, and `ink` must read as text on the page.
  accent: { light: "#6b2c86", ink: "#592270", dark: "#c99ae3", darkInk: "#dcb9f0", onDark: "#1c0728" },

  themes: {
    lede: "Keep coming back to these four themes as you go. They're always one tap away under <strong>Look for</strong>, and many of the details are tagged with the theme they show.",
    sheetLede: "Four themes to follow from the statues to the bookshelves.",
  },

  map: {
    opening: null,                    // part numbers to frame at first, or null for the whole route
    note: "Pins mark stops in order; lines show sequence, not paths.",
    gpsHint: "GPS can be weak between tall buildings, so try in the open.",
    bounds: [[51.46, -0.145], [51.54, -0.045]], // [south, west], [north, east]: coordinates outside are mistakes
    officialMap: null,
  },

  today: {
    notes: [
      { day: 1, text: "On Mondays the Vagina Museum and the Feminist Library are usually both closed. The first two parts still work." },
      { day: 2, text: "On Tuesdays the Vagina Museum is usually closed. The first two parts still work." },
      { day: 5, text: "On Fridays the Feminist Library usually shuts at 17:00, so try to keep to the planned times." },
    ],
  },

  finish: {
    eyebrow: "The end of the tour",
    heading: "To Peckham Rye station",
    nextTitle: "Finish at Peckham Rye station",
    nextText: "",
  },
};
