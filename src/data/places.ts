export type CategoryId =
  | "bars"
  | "crash"
  | "cappuccinos"
  | "cry"
  | "dinner"
  | "breakup"
  | "sun"
  | "solo"
  | "cozy"
  | "shops";

export type Category = {
  id: CategoryId;
  label: string;       // short — used in chips
  longLabel: string;   // shown in popups/detail
  emoji: string;
  color: string;       // pin color
};

export const CATEGORIES: Category[] = [
  {
    id: "bars",
    label: "Bars",
    longLabel: "Cocktail & wine bars",
    emoji: "🍸",
    color: "#E94B6A",
  },
  {
    id: "crash",
    label: "Crash out",
    longLabel: "Places to crash out",
    emoji: "😩",
    color: "#9B7EDC",
  },
  {
    id: "cappuccinos",
    label: "Cappuccinos",
    longLabel: "Best cappuccinos",
    emoji: "☕",
    color: "#B5713A",
  },
  {
    id: "cry",
    label: "Cry",
    longLabel: "Places to cry",
    emoji: "😢",
    color: "#4A90E2",
  },
  {
    id: "dinner",
    label: "Private dining",
    longLabel: "Private dining",
    emoji: "🍽️",
    color: "#5FA86F",
  },
  {
    id: "breakup",
    label: "Cofounder breakups",
    longLabel: "Where to break up with your cofounder",
    emoji: "💔",
    color: "#D26B8E",
  },
  {
    id: "sun",
    label: "Sun spots",
    longLabel: "Sun spots",
    emoji: "☀️",
    color: "#E8A33C",
  },
  {
    id: "solo",
    label: "Solo date spots",
    longLabel: "Solo date spots",
    emoji: "🍜",
    color: "#2FA8A0",
  },
  {
    id: "cozy",
    label: "Cozy spots",
    longLabel: "Cozy spots to stay dry",
    emoji: "🕯️",
    color: "#C2553A",
  },
  {
    id: "shops",
    label: "Local shops",
    longLabel: "Favorite local shops",
    emoji: "🛍️",
    color: "#7B3F8C",
  },
];

export type Place = {
  id: string;
  name: string;
  category: CategoryId;
  lat: number;
  lng: number;
  address?: string; // street address — shown small; keep `note` for the actual take
  note?: string;
  needsReview?: boolean; // approximate coords; refine via CLI
  addedAt?: string; // ISO date "YYYY-MM-DD" — surfaced as "new since last visit"
};

// Coordinates are best-effort from public knowledge.
// Run `npm run geocode` (with a Mapbox token) to refine to exact lat/lng.
export const PLACES: Place[] = [
  // ───────── BARS ─────────
  { id: "bar-crenn",     name: "Bar Crenn",        category: "bars", lat: 37.7984, lng: -122.4368, address: "3131 Fillmore" },
  { id: "bar-sprez",     name: "Bar Sprezzatura",  category: "bars", lat: 37.7957, lng: -122.3993, note: "One Maritime Plaza (300 Clay St)" },
  { id: "bar-bibi",      name: "Bar Bibi",         category: "bars", lat: 37.7955, lng: -122.4189, address: "1448 Pacific Ave", note: "Russian Hill", needsReview: true },
  { id: "verjus",        name: "Verjus",           category: "bars", lat: 37.7960, lng: -122.4033, address: "528 Washington", note: "wine bar" },
  { id: "anina",         name: "Anina",            category: "bars", lat: 37.7766, lng: -122.4258, note: "Hayes Valley cocktails" },
  { id: "geelou",        name: "Geelou",           category: "bars", lat: 37.7998, lng: -122.4415, address: "3251 Scott St" },
  { id: "waystone",      name: "Waystone",         category: "bars", lat: 37.7996, lng: -122.4110, address: "1609 Powell St", note: "North Beach", needsReview: true },
  { id: "key-klub",      name: "Key Klub",         category: "bars", lat: 37.7901, lng: -122.4114, address: "850 Bush St" },
  { id: "bar-darling",   name: "Bar Darling",      category: "bars", lat: 37.8004, lng: -122.4400, address: "2263 Chestnut St", note: "Marina", needsReview: true },
  { id: "horsefeather",  name: "Horsefeather",     category: "bars", lat: 37.7740, lng: -122.4374, address: "528 Divisadero" },
  { id: "the-interval",  name: "The Interval",     category: "bars", lat: 37.8062, lng: -122.4310, note: "Long Now @ Fort Mason" },
  { id: "union-larder",  name: "Union Larder",     category: "bars", lat: 37.7988, lng: -122.4192, address: "1945 Hyde St" },
  { id: "celeste",       name: "Céleste",          category: "bars", lat: 37.7970, lng: -122.4349, address: "2165 Union St" },
  { id: "harper-rye",    name: "Harper & Rye",     category: "bars", lat: 37.7922, lng: -122.4213, address: "1695 Polk St" },
  { id: "side-a",        name: "Side A",           category: "bars", lat: 37.7607, lng: -122.4117, address: "2814 19th St" },
  { id: "buddy",         name: "Buddy",            category: "bars", lat: 37.7553, lng: -122.4172, address: "3115 22nd St", note: "Mission", needsReview: true },
  { id: "beehive",       name: "Beehive",          category: "bars", lat: 37.7591, lng: -122.4214, address: "842 Valencia" },
  { id: "amelies",       name: "Amélie",           category: "bars", lat: 37.7932, lng: -122.4214, address: "1754 Polk St", note: "wine bar" },
  { id: "true-laurel",   name: "True Laurel",      category: "bars", lat: 37.7595, lng: -122.4112, address: "753 Alabama" },
  { id: "trick-dog",     name: "Trick Dog",        category: "bars", lat: 37.7592, lng: -122.4108, address: "3010 20th St" },
  { id: "abv",           name: "ABV",              category: "bars", lat: 37.7651, lng: -122.4218, address: "3174 16th St" },
  { id: "fools-errand",  name: "Fool's Errand",    category: "bars", lat: 37.7749, lng: -122.4380, address: "639A Divisadero" },
  { id: "leftdoor",      name: "Left Door",        category: "bars", lat: 37.7976, lng: -122.4314, address: "1905 Union" },
  { id: "ruby-wine-bar",  name: "Ruby Wine",        category: "bars", lat: 37.7626, lng: -122.3976, address: "1419 18th St", note: "Potrero Hill natural wine", addedAt: "2026-07-14" },
  { id: "twenty-spot-bar",name: "20 Spot",          category: "bars", lat: 37.7586, lng: -122.4203, address: "3565 20th St", note: "Mission wine bar", addedAt: "2026-07-14" },
  { id: "starlite",       name: "Starlite",         category: "bars", lat: 37.7889, lng: -122.4086, address: "450 Powell", note: "Beacon Grand rooftop, 21st floor", addedAt: "2026-07-14" },
  { id: "lobalita",       name: "Lobalita",         category: "bars", lat: 37.8005, lng: -122.4394, address: "2231 Chestnut St", note: "Marina, by the Bar Darling team", addedAt: "2026-07-14" },
  { id: "el-chato",       name: "El Chato",         category: "bars", lat: 37.7576, lng: -122.4097, address: "2301 Bryant St", note: "Spanish taberna", addedAt: "2026-07-14" },
  { id: "pearl-6101",     name: "Pearl 6101",       category: "bars", lat: 37.7842, lng: -122.4831, address: "6101 California St", note: "bar seats for walk-ins", addedAt: "2026-07-14" },

  // ───────── CRASH OUT ─────────
  { id: "wework-embarcadero", name: "WeWork Embarcadero",  category: "crash", lat: 37.7950, lng: -122.3996 },
  { id: "the-landing",        name: "The Landing",         category: "crash", lat: 37.7798, lng: -122.5116, address: "680 Point Lobos Ave" },
  { id: "the-landing-22nd",   name: "The Landing",         category: "crash", lat: 37.7569, lng: -122.3947, address: "1395 22nd St", note: "Dogpatch" },
  { id: "fitness-sf-transbay",name: "Fitness SF Transbay", category: "crash", lat: 37.7899, lng: -122.3966, address: "425 Mission St", note: "Transit Center" },
  { id: "fort-mason-crash",   name: "Fort Mason",          category: "crash", lat: 37.8068, lng: -122.4313 },
  { id: "blondies",           name: "Blondie's",           category: "crash", lat: 37.7644, lng: -122.4216, address: "540 Valencia" },
  { id: "dolores-park",       name: "Dolores Park",        category: "crash", lat: 37.7596, lng: -122.4269 },
  { id: "shanghai-kellys",    name: "Shanghai Kelly's",    category: "crash", lat: 37.7972, lng: -122.4216, note: "Polk St" },
  { id: "salesforce-park-crash", name: "Salesforce Park",  category: "crash", lat: 37.7898, lng: -122.3942 },
  { id: "equinox-union",      name: "Equinox on Union",    category: "crash", lat: 37.7973, lng: -122.4326, address: "2055 Union St" },

  // ───────── CAPPUCCINOS ─────────
  { id: "st-frank",        name: "Saint Frank",       category: "cappuccinos", lat: 37.7975, lng: -122.4222, address: "2340 Polk St", note: "Russian Hill" },
  { id: "juniper",         name: "Juniper",           category: "cappuccinos", lat: 37.7897, lng: -122.4207, address: "1401 Polk St" },
  { id: "andytown",        name: "Andytown",          category: "cappuccinos", lat: 37.7551, lng: -122.4977, note: "get the whipped cream" },
  { id: "hedge",           name: "Hedge",             category: "cappuccinos", lat: 37.7614, lng: -122.4161, address: "434 Shotwell St" },
  { id: "grand-coffee",    name: "Grand Coffee",      category: "cappuccinos", lat: 37.7539, lng: -122.4185, address: "2663 Mission St", needsReview: true },
  { id: "third-wheel",     name: "Third Wheel Coffee",category: "cappuccinos", lat: 37.7732, lng: -122.4355, address: "991 Oak St" },
  { id: "wooden-coffee",   name: "Wooden Coffee House",category:"cappuccinos", lat: 37.7660, lng: -122.4498, address: "862 Cole St" },

  // ───────── CRY ─────────
  { id: "golden-gate-park", name: "Golden Gate Park", category: "cry", lat: 37.7694, lng: -122.4862 },
  { id: "crissy-fields",    name: "Crissy Field",     category: "cry", lat: 37.8033, lng: -122.4658 },
  { id: "rodeo-beach",      name: "Rodeo Beach",      category: "cry", lat: 37.8323, lng: -122.5365, note: "technically Marin but worth it" },
  { id: "buena-vista-park", name: "Buena Vista Park", category: "cry", lat: 37.7691, lng: -122.4399 },
  { id: "japantown",        name: "Japantown",        category: "cry", lat: 37.7855, lng: -122.4297 },
  { id: "ocean-beach",      name: "Ocean Beach",      category: "cry", lat: 37.7591, lng: -122.5108 },
  { id: "ferry-bldg-bench", name: "Ferry Building benches", category: "cry", lat: 37.7955, lng: -122.3937 },
  { id: "the-ferry",        name: "The Ferry",        category: "cry", lat: 37.7958, lng: -122.3933, note: "ride it" },
  { id: "lafayette-park-cry", name: "Lafayette Park",   category: "cry", lat: 37.7916, lng: -122.4274, note: "facing Washington St" },

  // ───────── DINNER ─────────
  { id: "arcana",         name: "Arcana",           category: "dinner", lat: 37.7566, lng: -122.4187, address: "2512 Mission St" },
  { id: "lazy-bear",      name: "Lazy Bear",        category: "dinner", lat: 37.7607, lng: -122.4226 },
  { id: "the-progress",   name: "The Progress",     category: "dinner", lat: 37.7831, lng: -122.4327 },
  { id: "foreign-cinema", name: "Foreign Cinema",   category: "dinner", lat: 37.7559, lng: -122.4191 },
  { id: "la-mar",         name: "La Mar",           category: "dinner", lat: 37.7977, lng: -122.3954, note: "Pier 1.5" },
  { id: "penny-roma",     name: "Penny Roma",       category: "dinner", lat: 37.7626, lng: -122.4044 },
  { id: "flour-water",    name: "Flour + Water",    category: "dinner", lat: 37.7593, lng: -122.4119, note: "Mission" },
  { id: "piccino",        name: "Piccino",          category: "dinner", lat: 37.7577, lng: -122.3901, address: "1001 Minnesota St", note: "Dogpatch" },
  { id: "dalida",         name: "Dalida",           category: "dinner", lat: 37.7995, lng: -122.4576, address: "101 Montgomery St", note: "Presidio" },
  { id: "saison",         name: "Saison",           category: "dinner", lat: 37.7848, lng: -122.3933, address: "178 Townsend", note: "tasting menu" },

  // ───────── BREAKUP ─────────
  { id: "south-park",      name: "South Park",       category: "breakup", lat: 37.7811, lng: -122.3934 },
  { id: "chase-to-fortmason", name: "Chase Center → Fort Mason walk", category: "breakup", lat: 37.7679, lng: -122.3874, note: "starts at Chase Center" },
  { id: "fort-mason-breakup", name: "Fort Mason",      category: "breakup", lat: 37.8068, lng: -122.4313 },
  { id: "the-battery",     name: "The Battery",      category: "breakup", lat: 37.7975, lng: -122.4007, address: "717 Battery St" },
  { id: "pacific-st-walk", name: "Pacific St walk",  category: "breakup", lat: 37.7940, lng: -122.4180, note: "Jackson Sq → Lafayette Park" },
  { id: "palace-hotel-lobby", name: "Palace Hotel lobby", category: "breakup", lat: 37.7882, lng: -122.4015 },
  { id: "salesforce-park-breakup", name: "Salesforce Park", category: "breakup", lat: 37.7898, lng: -122.3942, note: "loop for hours" },
  { id: "palace-of-fine-arts", name: "Palace of Fine Arts", category: "breakup", lat: 37.8029, lng: -122.4485 },
  // ───────── SOAK UP THE SUN ─────────
  { id: "baker-beach",       name: "Baker Beach",          category: "sun", lat: 37.7931, lng: -122.4838 },
  { id: "marina-green",      name: "Marina Green",         category: "sun", lat: 37.8066, lng: -122.4391 },
  { id: "ocean-beach-sun",   name: "Ocean Beach",          category: "sun", lat: 37.7562, lng: -122.5102 },
  { id: "golden-gate-park-sun", name: "Golden Gate Park",  category: "sun", lat: 37.7694, lng: -122.4822 },
  { id: "pan-handle-sun",    name: "The Panhandle",        category: "sun", lat: 37.7717, lng: -122.4513, note: "GG Park's eastern strip" },
  { id: "crissy-field-sun",  name: "Crissy Field",         category: "sun", lat: 37.8033, lng: -122.4658 },
  { id: "dolores-park-sun",  name: "Dolores Park",         category: "sun", lat: 37.7597, lng: -122.4271 },
  { id: "fort-funston",      name: "Fort Funston",         category: "sun", lat: 37.7191, lng: -122.5033 },
  { id: "marshalls-beach",   name: "Marshall's Beach",     category: "sun", lat: 37.8019, lng: -122.4793, note: "below the Presidio cliffs" },
  { id: "palace-of-fine-arts-sun", name: "Palace of Fine Arts", category: "sun", lat: 37.8029, lng: -122.4485, addedAt: "2026-05-18" },
  { id: "sutro-baths",       name: "Sutro Baths",          category: "sun", lat: 37.7803, lng: -122.5136, addedAt: "2026-05-18" },
  { id: "hellman-hollow",    name: "Hellman Hollow",       category: "sun", lat: 37.7692, lng: -122.4857, note: "Golden Gate Park", addedAt: "2026-05-18" },
  { id: "alamo-square-park", name: "Alamo Square Park",    category: "sun", lat: 37.7764, lng: -122.4347, addedAt: "2026-05-18" },
  { id: "lafayette-park-sun",name: "Lafayette Park",       category: "sun", lat: 37.7915, lng: -122.4279, addedAt: "2026-05-18" },
  { id: "fort-mason-sun",    name: "Fort Mason",           category: "sun", lat: 37.8063, lng: -122.4290, addedAt: "2026-05-18" },
  { id: "francisco-park",    name: "Francisco Park",       category: "sun", lat: 37.8039, lng: -122.4209, addedAt: "2026-05-18" },
  { id: "andytown-jackson-square", name: "Andytown", category: "cappuccinos", lat: 37.7986, lng: -122.3996, address: "747 Front St", note: "downtown kiosk, weekdays", needsReview: true, addedAt: "2026-05-19" },
  { id: "comptons-coffee",   name: "Compton's Coffee",      category: "cappuccinos", lat: 37.7874, lng: -122.4334, address: "1910 Fillmore", addedAt: "2026-05-19" },
  { id: "native-twins",      name: "Native Twins",          category: "cappuccinos", lat: 37.7916, lng: -122.4274, note: "coffee trailer, top of Lafayette Park — Wed–Sun", addedAt: "2026-05-19" },
  { id: "motoring-coffee",   name: "Motoring Coffee",       category: "cappuccinos", lat: 37.7982, lng: -122.4246, address: "1525 Union St", addedAt: "2026-05-19" },
  { id: "verve-mission",     name: "Verve Coffee",          category: "cappuccinos", lat: 37.7671, lng: -122.4291, address: "2101 Market St", addedAt: "2026-05-19" },
  { id: "the-social-study",  name: "The Social Study",      category: "cappuccinos", lat: 37.7842, lng: -122.4325, note: "more wine bar these days — opens ~1pm", addedAt: "2026-05-19" },
  { id: "jane-on-fillmore",  name: "Jane on Fillmore",      category: "cappuccinos", lat: 37.7894, lng: -122.4341, addedAt: "2026-05-19" },
  { id: "coit-tower-cry",    name: "Coit Tower",                  category: "cry",   lat: 37.8024, lng: -122.4058, addedAt: "2026-05-19" },
  { id: "fort-mason-cry",    name: "Fort Mason",                  category: "cry",   lat: 37.8063, lng: -122.4290, addedAt: "2026-05-19" },
  { id: "presidio-cry",      name: "Presidio",                    category: "cry",   lat: 37.7987, lng: -122.4646, addedAt: "2026-05-19" },
  { id: "coit-tower-crash",  name: "Coit Tower",                  category: "crash", lat: 37.8024, lng: -122.4058, addedAt: "2026-05-19" },
  { id: "presidio-crash",    name: "Presidio",                    category: "crash", lat: 37.7987, lng: -122.4646, addedAt: "2026-05-19" },
  { id: "gg-bridge-vista",   name: "Golden Gate Bridge Vista Point", category: "crash", lat: 37.8074, lng: -122.4750, note: "SF-side overlook", addedAt: "2026-05-19" },
  { id: "cotogna",        name: "Cotogna",        category: "dinner", lat: 37.7974, lng: -122.4035, address: "490 Pacific Ave", addedAt: "2026-05-21" },
  { id: "tap-room",       name: "Golden Gate Tap Room", category: "dinner", lat: 37.7889, lng: -122.4087, address: "449 Powell St", addedAt: "2026-05-21" },
  { id: "the-post-room",  name: "The Post Room",  category: "dinner", lat: 37.7890, lng: -122.4083, address: "450 Powell St", addedAt: "2026-05-21" },
  { id: "camino-alto",    name: "Camino Alto",    category: "dinner", lat: 37.7979, lng: -122.4276, address: "1715 Union St", addedAt: "2026-05-21" },
  { id: "angler",         name: "Angler",         category: "dinner", lat: 37.7931, lng: -122.3922, address: "132 The Embarcadero", addedAt: "2026-05-21" },
  { id: "coffee-movement", name: "The Coffee Movement", category: "cappuccinos", lat: 37.7948, lng: -122.4103, addedAt: "2026-05-21" },
  { id: "pier-14",        name: "Pier 14",        category: "sun",   lat: 37.7940, lng: -122.3906, addedAt: "2026-05-22" },
  { id: "pier-7",         name: "Pier 7",         category: "crash", lat: 37.7994, lng: -122.3955, addedAt: "2026-05-22" },
  // ───────── SOLO DATE SPOTS ─────────
  { id: "saru-handroll",  name: "Saru Handroll Bar", category: "solo", lat: 37.7972, lng: -122.4219, address: "2206 Polk St", note: "counter seats, walk-in only", addedAt: "2026-07-14" },
  { id: "mensho-tokyo",   name: "Mensho Tokyo",      category: "solo", lat: 37.7866, lng: -122.4137, address: "676 Geary St", note: "ramen counter", addedAt: "2026-07-14" },
  { id: "bar-crenn-solo", name: "Bar Crenn",         category: "solo", lat: 37.7984, lng: -122.4368, address: "3131 Fillmore", addedAt: "2026-07-14" },
  { id: "bodega-wine-bar",name: "Bodega",            category: "solo", lat: 37.8014, lng: -122.4128, address: "700 Columbus Ave", note: "North Beach wine bar", addedAt: "2026-07-14" },
  { id: "cheese-plus",    name: "Cheese Plus",       category: "solo", lat: 37.7953, lng: -122.4218, address: "2001 Polk St", note: "corner of Polk & Pacific", addedAt: "2026-07-14" },
  { id: "ruby-wine",      name: "Ruby Wine",         category: "solo", lat: 37.7626, lng: -122.3976, address: "1419 18th St", note: "Potrero Hill natural wine", addedAt: "2026-07-14" },
  { id: "rt-rotisserie",  name: "RT Rotisserie",     category: "solo", lat: 37.7752, lng: -122.4212, address: "101 Oak St", note: "Hayes Valley", addedAt: "2026-07-14" },
  { id: "house-of-prime-rib", name: "House of Prime Rib", category: "solo", lat: 37.7938, lng: -122.4234, address: "1906 Van Ness Ave", addedAt: "2026-07-14" },
  { id: "palmers",        name: "Palmer's Tavern",   category: "solo", lat: 37.7897, lng: -122.4344, address: "2298 Fillmore St", addedAt: "2026-07-14" },
  { id: "golden-gate-park-solo", name: "Golden Gate Park", category: "solo", lat: 37.7694, lng: -122.4862, addedAt: "2026-07-14" },
  { id: "alamo-square-solo", name: "Alamo Square Park", category: "solo", lat: 37.7764, lng: -122.4347, addedAt: "2026-07-14" },
  { id: "conservatory-of-flowers", name: "Conservatory of Flowers", category: "solo", lat: 37.7725, lng: -122.4602, address: "100 JFK Dr", note: "Golden Gate Park", addedAt: "2026-07-14" },
  { id: "asian-art-museum", name: "Asian Art Museum", category: "solo", lat: 37.7802, lng: -122.4162, address: "200 Larkin St", addedAt: "2026-07-14" },
  { id: "hamburguesa-bar", name: "Hamburguesa Bar",  category: "solo", lat: 37.7880, lng: -122.4005, address: "78 2nd St", note: "SoMa", addedAt: "2026-07-14" },
  { id: "verjus-solo",    name: "Verjus",            category: "solo", lat: 37.7960, lng: -122.4033, address: "528 Washington", note: "wine bar", addedAt: "2026-07-14" },
  { id: "twenty-spot",    name: "20 Spot",           category: "solo", lat: 37.7586, lng: -122.4203, address: "3565 20th St", note: "Mission wine bar", addedAt: "2026-07-14" },
  { id: "golden-sardine", name: "Golden Sardine",    category: "solo", lat: 37.7986, lng: -122.4075, address: "362 Columbus Ave", note: "North Beach", addedAt: "2026-07-14" },
  // ───────── PRIVATE DINING — actual private rooms ─────────
  { id: "quince",         name: "Quince",            category: "dinner", lat: 37.7974, lng: -122.4033, address: "470 Pacific Ave", note: "West Room, seats 16, above the wine cellar", addedAt: "2026-07-30" },
  { id: "nisei",          name: "Nisei",             category: "dinner", lat: 37.7982, lng: -122.4220, address: "2316 Polk St", note: "Kimono Room, 6–12 tasting / up to 20 custom", addedAt: "2026-07-30" },
  { id: "liholiho",       name: "Liholiho Yacht Club", category: "dinner", lat: 37.7882, lng: -122.4146, address: "871 Sutter St", note: "the old Gen-Gen Room downstairs, 10–20", addedAt: "2026-07-30" },
  { id: "happy-crane",    name: "The Happy Crane",   category: "dinner", lat: 37.7775, lng: -122.4232, address: "451 Gough St", note: "Silk Room, 12 seated", addedAt: "2026-07-30" },
  { id: "nari",           name: "Nari",              category: "dinner", lat: 37.7854, lng: -122.4286, address: "1625 Post St", note: "Wine Room (12) or Suda Room (24–40), Hotel Kabuki", addedAt: "2026-07-30" },
  { id: "che-fico",       name: "Che Fico",          category: "dinner", lat: 37.7774, lng: -122.4380, address: "838 Divisadero", note: "Celentano Room, 14–16 — temporarily closed after a June fire, check before booking", addedAt: "2026-07-30" },
  { id: "spruce",         name: "Spruce",            category: "dinner", lat: 37.7877, lng: -122.4528, address: "3640 Sacramento St", note: "several rooms, 12–40, custom menus", addedAt: "2026-07-30" },
  { id: "ernest",         name: "Ernest",            category: "dinner", lat: 37.7632, lng: -122.4110, address: "1890 Bryant St", note: "private room, 7–14 family style", addedAt: "2026-07-30" },
  { id: "san-ho-won",     name: "San Ho Won",        category: "dinner", lat: 37.7596, lng: -122.4102, address: "2170 Bryant St", note: "private room up to 16, set menu, 5:30 or 8:30", addedAt: "2026-07-30" },
  { id: "wolfsbane",      name: "Wolfsbane",         category: "dinner", lat: 37.7581, lng: -122.3882, address: "2495 3rd St", note: "The Den, 22 seated, ~7 courses", addedAt: "2026-07-30" },
  { id: "arquet",         name: "Arquet",            category: "dinner", lat: 37.7955, lng: -122.3935, address: "1 Ferry Building", note: "PDR seats 18, patio 48 with bridge views", addedAt: "2026-07-30" },
  { id: "mister-jius",    name: "Mister Jiu's",      category: "dinner", lat: 37.7937, lng: -122.4067, address: "28 Waverly Pl", note: "Double Happiness room, glass panels + velvet curtain", addedAt: "2026-07-30" },
  { id: "moongate-lounge",name: "Moongate Lounge",   category: "dinner", lat: 37.7937, lng: -122.4067, address: "28 Waverly Pl", note: "upstairs at Mister Jiu's, buyout 80–100", addedAt: "2026-07-30" },
  { id: "roka-akor",      name: "Roka Akor",         category: "dinner", lat: 37.7965, lng: -122.4037, address: "801 Montgomery St", note: "private room seats 18, robata + sushi", addedAt: "2026-07-30" },
  { id: "gigis",          name: "GiGi's",            category: "dinner", lat: 37.7717, lng: -122.4372, address: "299 Divisadero St", note: "wine bar", addedAt: "2026-08-03" },
  { id: "gigis-solo",     name: "GiGi's",            category: "solo",   lat: 37.7717, lng: -122.4372, address: "299 Divisadero St", note: "wine bar", addedAt: "2026-08-03" },
  { id: "double-black",   name: "Double Black",      category: "cappuccinos", lat: 37.7654, lng: -122.4502, address: "925 Cole St", note: "inside Yardsale, Cole Valley", addedAt: "2026-08-03" },
{ id: "side-characters",name: "Side Characters",   category: "cappuccinos", lat: 37.7973, lng: -122.4219, address: "2216 Polk St", note: "records + coffee", addedAt: "2026-08-03" },
{ id: "sohn",           name: "SOHN",              category: "cappuccinos", lat: 37.7577, lng: -122.3884, address: "2535 3rd St", note: "Korean-inspired café, Dogpatch", addedAt: "2026-08-03" },
  { id: "crissy-field-crash", name: "Crissy Field", category: "crash", lat: 37.8033, lng: -122.4658, addedAt: "2026-08-03" },
  { id: "bar-part-time",    name: "Bar Part Time",   category: "crash", lat: 37.7681, lng: -122.4242, address: "496 14th St", note: "natural wine + disco", addedAt: "2026-08-03" },
  { id: "the-midway",       name: "The Midway",      category: "crash", lat: 37.7495, lng: -122.3861, address: "900 Marin St", note: "Bayview warehouse venue", addedAt: "2026-08-03" },
  { id: "celeste-solo",     name: "Céleste",         category: "solo", lat: 37.7970, lng: -122.4349, address: "2165 Union St", addedAt: "2026-08-03" },
  { id: "amelie-solo",      name: "Amélie",          category: "solo", lat: 37.7932, lng: -122.4214, address: "1754 Polk St", note: "wine bar", addedAt: "2026-08-03" },
  { id: "ken-solo",         name: "Ken",             category: "solo", lat: 37.7715, lng: -122.4369, address: "252 Divisadero St", note: "omakase counter", addedAt: "2026-08-03" },
  { id: "horsefeather-solo",name: "Horsefeather",    category: "solo", lat: 37.7740, lng: -122.4374, address: "528 Divisadero", addedAt: "2026-08-03" },
  { id: "key-klub-solo",    name: "Key Klub",        category: "solo", lat: 37.7901, lng: -122.4114, address: "850 Bush St", addedAt: "2026-08-03" },
  { id: "sydney-walton-square", name: "Sydney Walton Square", category: "sun", lat: 37.7982, lng: -122.3987, note: "Front & Jackson — Jackson Square pocket park", addedAt: "2026-09-08" },
{ id: "tunnel-tops", name: "Presidio Tunnel Tops", category: "sun", lat: 37.8027, lng: -122.4573, note: "lawns + bay views above the tunnels", addedAt: "2026-09-08" },
{ id: "presidio-lawn", name: "Presidio Main Parade Lawn", category: "sun", lat: 37.7989, lng: -122.4553, note: "Main Post lawn", addedAt: "2026-09-08" },
  // ───────── NEW (nov 2026) ─────────
  { id: "rampant",         name: "Rampant Bottle + Bar", category: "bars", lat: 37.7759, lng: -122.4966, address: "3516 Balboa St", note: "Outer Richmond natural wine", addedAt: "2026-11-17" },
  { id: "rampant-crash",   name: "Rampant Bottle + Bar", category: "crash", lat: 37.7759, lng: -122.4966, address: "3516 Balboa St", note: "closed Tuesdays", addedAt: "2026-11-17" },
  { id: "jilli",           name: "Jilli",               category: "bars", lat: 37.7667, lng: -122.4178, address: "1503 15th St", note: "Mission sool jib — makgeolli + Korean bar food", addedAt: "2026-11-17" },
  { id: "frankies",  name: "Frankie's",           category: "bars", lat: 37.8003, lng: -122.4397, note: "Marina martini bar on Pierce St — baked oysters, mortadella sandwiches", needsReview: true, addedAt: "2026-11-17" },
  { id: "the-wild-fox",    name: "The Wild Fox",        category: "cappuccinos", lat: 37.7927, lng: -122.4, address: "123 Battery St", note: "Japanese-inspired café, FiDi, next to the consulate", addedAt: "2026-11-17" },
  { id: "spro-spear",      name: "SPRO Coffee Lab",     category: "cappuccinos", lat: 37.7912, lng: -122.392, address: "201 Spear St", note: "new FiDi café", addedAt: "2026-11-17" },
  { id: "golden-sardine-cry", name: "Golden Sardine",   category: "cry", lat: 37.7986, lng: -122.4075, address: "362 Columbus Ave", note: "mini-library wine bar, quiet corners", addedAt: "2026-11-17" },
  { id: "big-four",        name: "The Big Four",        category: "crash", lat: 37.7914, lng: -122.4121, address: "1075 California St", note: "Nob Hill hotel bar", addedAt: "2026-11-17" },
  { id: "esme",            name: "Esmé",                category: "bars", lat: 37.7724, lng: -122.4374, address: "311 Divisadero St", note: "wine bar", addedAt: "2026-11-17" },
  { id: "rose-pizzeria",   name: "Rose Pizzeria",       category: "solo", lat: 37.7831, lng: -122.4592, address: "1 Clement St", note: "Inner Richmond, first SF location — also a date spot", addedAt: "2026-11-17" },
  { id: "the-laundromat",  name: "The Laundromat",      category: "solo", lat: 37.7755, lng: -122.4989, address: "3725 Balboa St", note: "Outer Richmond — also a date spot", addedAt: "2026-11-17" },
  { id: "side-a-solo",    name: "Side A",              category: "solo", lat: 37.7607, lng: -122.4117, address: "2814 19th St", note: "Mission — also a date spot", addedAt: "2026-11-17" },
  { id: "joujou",         name: "JouJou",              category: "solo", lat: 37.7697, lng: -122.4038, address: "65 Division St", note: "glamorous French — solo bar seat or date night", addedAt: "2026-11-17" },
  { id: "verve-wine-fillmore", name: "Verve Wine",         category: "bars", lat: 37.7913, lng: -122.4342, address: "2358 Fillmore St", note: "wine shop + bar on Fillmore", addedAt: "2026-11-17" },
  // ───────── COZY SPOTS (dec 2026) ─────────
  { id: "starlite-cozy",      name: "Starlite",                 category: "cozy", lat: 37.7890, lng: -122.4083, address: "450 Powell St", note: "21 floors up at the Beacon Grand — city lights, vinyl, rain on the glass", addedAt: "2026-12-01" },
  { id: "bar-crenn-cozy",     name: "Bar Crenn",                category: "cozy", lat: 37.7984, lng: -122.4359, address: "3131 Fillmore St", note: "candlelit Parisian salon", addedAt: "2026-12-01" },
  { id: "bar-sprez-cozy",     name: "Bar Sprezzatura",          category: "cozy", lat: 37.7957, lng: -122.3993, address: "300 Clay St", note: "blue velvet + gold ceiling, feels like Venice", addedAt: "2026-12-01" },
  { id: "social-study-cozy",  name: "The Social Study",         category: "cozy", lat: 37.7842, lng: -122.4325, address: "1795 Geary Blvd", note: "brick walls, silent films on the wall, wine cocktails", addedAt: "2026-12-01" },
  { id: "fairmont-cozy",      name: "The Fairmont",             category: "cozy", lat: 37.7924, lng: -122.4098, address: "950 Mason St", note: "Nob Hill lobby — marble, gilt columns, sit anywhere", addedAt: "2026-12-01" },
  { id: "proper-cozy",        name: "The Proper Hotel",         category: "cozy", lat: 37.7808, lng: -122.4125, address: "1100 Market St", note: "maximalist lobby, grab a corner + a drink", addedAt: "2026-12-01" },
  { id: "the-commons-cozy",   name: "The Commons",              category: "cozy", lat: 37.7762, lng: -122.4261, address: "550 Laguna St", note: "Hayes Valley community living room — check public hours", addedAt: "2026-12-01" },
  { id: "dandelion-valencia", name: "Dandelion Chocolate",      category: "cozy", lat: 37.7610, lng: -122.4218, address: "740 Valencia St", note: "drinking chocolate at the OG Mission shop", addedAt: "2026-12-01" },
  { id: "dandelion-chestnut", name: "Dandelion Chocolate",      category: "cozy", lat: 37.8008, lng: -122.4378, address: "2072 Chestnut St", note: "Marina café, same drinking chocolate", addedAt: "2026-12-01" },
  { id: "zuni-cozy",          name: "Zuni Café",                category: "cozy", lat: 37.7736, lng: -122.4216, address: "1658 Market St", note: "copper bar, roast chicken, lunch that turns into dinner", addedAt: "2026-12-01" },
  { id: "delah-cozy",         name: "Delah Coffee",             category: "cozy", lat: 37.7810, lng: -122.4003, address: "370 4th St", note: "Yemeni coffee + pistachio milk cake", addedAt: "2026-12-01" },
  { id: "caffe-trieste",      name: "Caffe Trieste",            category: "cozy", lat: 37.7987, lng: -122.4073, address: "601 Vallejo St", note: "North Beach since 1956", addedAt: "2026-12-01" },
  { id: "hotel-kabuki",       name: "Hotel Kabuki",             category: "cozy", lat: 37.7854, lng: -122.4286, address: "1625 Post St", note: "calm Japantown lobby", addedAt: "2026-12-01" },
  { id: "garden-court",       name: "The Garden Court",         category: "cozy", lat: 37.7879, lng: -122.4019, address: "2 New Montgomery St", note: "Palace Hotel — afternoon tea under the stained-glass dome", addedAt: "2026-12-01" },
  { id: "the-page",           name: "The Page",                 category: "cozy", lat: 37.7721, lng: -122.4371, address: "298 Divisadero St", note: "red booths + book-lined back room, opens 4pm", addedAt: "2026-12-01" },
  { id: "the-battery",        name: "The Battery",              category: "cozy", lat: 37.7979, lng: -122.4011, address: "717 Battery St", note: "members' club — bring a member", addedAt: "2026-12-01" },
  { id: "left-door",          name: "Left Door",                category: "cozy", lat: 37.7976, lng: -122.4307, address: "1905 Union St", note: "upstairs from the Bus Stop — fireplace, velvet couches, martinis", addedAt: "2026-12-01" },
  { id: "hotel-biron",        name: "Hôtel Biron",              category: "cozy", lat: 37.7736, lng: -122.4219, address: "45 Rose St", note: "candlelit wine bar down the alley behind Zuni", addedAt: "2026-12-01" },
  { id: "holy-water",         name: "Holy Water",               category: "cozy", lat: 37.7394, lng: -122.4183, address: "309 Cortland Ave", note: "Bernal — religious kitsch, rare beers, dogs welcome", addedAt: "2026-12-01" },
  { id: "the-interval",       name: "The Interval",             category: "cozy", lat: 37.8069, lng: -122.4322, address: "2 Marina Blvd", note: "Long Now's bar-museum at Fort Mason", addedAt: "2026-12-01" },
  { id: "kissakeko",          name: "Kissakeko",                category: "cozy", lat: 37.7958, lng: -122.4119, address: "1327 Mason St", note: "hushed listening bar, sake, no phones", addedAt: "2026-12-01" },
  { id: "harlan-records",     name: "Harlan Records",           category: "cozy", lat: 37.7903, lng: -122.4049, address: "18 Harlan Pl", note: "vinyl-only listening bar down an alley", addedAt: "2026-12-01" },
  { id: "obscenity",          name: "Obscenity + the Bohemian Lounge", category: "cozy", lat: 37.7893, lng: -122.4098, address: "562 Sutter St", note: "Hotel Emblem's Beat-era lobby bar — whiskey + jazz", addedAt: "2026-12-01" },
  { id: "cold-drinks",        name: "Cold Drinks",              category: "cozy", lat: 37.7980, lng: -122.4079, address: "644 Broadway", note: "hidden upstairs at China Live — tuxedoed bartenders, scotch", addedAt: "2026-12-01" },
  { id: "relove", name: "ReLove", category: "shops", lat: 37.7936, lng: -122.4217, address: "1815 Polk St", note: "designer + vintage resale, check the back rack", addedAt: "2026-12-18" },
  { id: "vacation-vintage", name: "Vacation", category: "shops", lat: 37.8008, lng: -122.4077, address: "1499 Grant Ave", note: "colorful vintage, mostly womenswear", addedAt: "2026-12-18" },
  { id: "ab-fits", name: "AB Fits", category: "shops", lat: 37.8011, lng: -122.4078, address: "1519 Grant Ave", note: "denim fitting + chain-stitch hemming since 1990", addedAt: "2026-12-18" },
  { id: "little-vine", name: "Little Vine", category: "shops", lat: 37.8012, lng: -122.4079, address: "1541 Grant Ave", note: "natural wine, cheese, sandwiches for Washington Square", addedAt: "2026-12-18" },
  { id: "empress-vintage", name: "Empress Vintage", category: "shops", lat: 37.7659, lng: -122.4133, address: "1962 Harrison St", note: "speakeasy-feel vintage on the edge of the Mission", addedAt: "2026-12-18" },
  { id: "stuff-by-luxe-mission", name: "Stuff by Luxe (Mission)", category: "shops", lat: 37.7681, lng: -122.4136, address: "1830 Harrison St", note: "the old Valencia Stuff, reborn in a giant warehouse", addedAt: "2026-12-18" },
  { id: "stuff-by-luxe-polk", name: "Stuff by Luxe (Polk)", category: "shops", lat: 37.7949, lng: -122.4207, address: "1545 Pacific Ave", note: "smaller Stuff off Polk — mid-century + oddities", addedAt: "2026-12-18" },
  { id: "via-margutta", name: "Via Margutta Vintage", category: "shops", lat: 37.8002, lng: -122.4076, address: "1455 Grant Ave", note: "old-Hollywood vintage, lots of menswear", addedAt: "2026-12-18" },
  { id: "frenzy-faire", name: "Frenzy Faire", category: "shops", lat: 37.8008, lng: -122.4074, address: "484 Union St", note: "handmade ceramics + vintage, Thu–Sun", addedAt: "2026-12-18" },
  { id: "nest", name: "Nest", category: "shops", lat: 37.7908, lng: -122.4341, address: "2300 Fillmore St", note: "bohemian home goods + gifts", addedAt: "2026-12-18" },
  { id: "cheese-plus-shop", name: "Cheese Plus", category: "shops", lat: 37.7951, lng: -122.4218, address: "2001 Polk St", note: "cheese, wine, and the Funky Chicken sandwich", addedAt: "2026-12-18" },
  { id: "rare-device", name: "Rare Device", category: "shops", lat: 37.7751, lng: -122.4377, address: "600 Divisadero St", note: "design gifts, prints, ceramics + a small gallery", addedAt: "2026-12-18" },
  { id: "lost-art-salon", name: "Lost Art Salon", category: "shops", lat: 37.7700, lng: -122.4178, address: "245 S Van Ness Ave #303", note: "20th-century art archive, affordable originals, Tue–Sat", addedAt: "2026-12-18" },
  { id: "super-simple", name: "Super Simple", category: "shops", lat: 37.7592, lng: -122.4211, address: "855 Valencia St", note: "warm-minimalist furniture, lighting + objects", addedAt: "2026-12-18" },
  { id: "golden-hour", name: "The Golden Hour", category: "shops", lat: 37.7829, lng: -122.4609, address: "147 Clement St", note: "curated vintage clothes + jewelry", addedAt: "2026-12-18" },
  { id: "park-life", name: "Park Life", category: "shops", lat: 37.7832, lng: -122.4617, address: "220 Clement St", note: "art books, prints, SF gifts", addedAt: "2026-12-18" },
  { id: "anthem", name: "ANTHEM", category: "shops", lat: 37.7885, lng: -122.4466, address: "3274 Sacramento St", note: "fine home furnishings + gifts; Bed & Bath two doors down", addedAt: "2026-12-18" },
  { id: "sue-fisher-king", name: "Sue Fisher King", category: "shops", lat: 37.7873, lng: -122.4338, address: "1913 Fillmore St", note: "handmade home goods, linens + tableware since 1978", addedAt: "2026-12-18" },
  { id: "heath-ceramics", name: "Heath Ceramics", category: "shops", lat: 37.7618, lng: -122.4113, address: "2900 18th St", note: "tile factory + showroom, bud vases, Tartine Manufactory inside", addedAt: "2026-12-18" },
  { id: "the-perish-trust", name: "The Perish Trust", category: "shops", lat: 37.7764, lng: -122.4379, address: "728 Divisadero St", note: "antiques, apothecary + oddities next to The Mill", addedAt: "2026-12-18" },
  { id: "march-sf", name: "MARCH", category: "shops", lat: 37.7885, lng: -122.4435, address: "3075 Sacramento St", note: "kitchen + tabletop heaven", addedAt: "2026-12-18" },
// <ADD_PLACES_HERE>  ← do not remove. `npm run add` inserts new entries above this line.
];

export const SF_CENTER: [number, number] = [37.7849, -122.4194];
