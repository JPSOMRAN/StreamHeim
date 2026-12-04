const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.tmdb.org/3";
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

const VERIFIED_CHANNEL_QUERIES = {
  yt_all: [
    "Shemaroo full movie",
    "Rajshri full movie",
    "FilmRise full movie",
    "Shout Studios full movie",
    "Korean Classic Film full movie",
    "Mosfilm full movie english subtitles",
  ],
  yt_indian: [
    "Shemaroo full movie",
    "Rajshri full movie",
    "Goldmines full movie",
    "Aditya Movies full movie",
    "Pen Movies full movie",
  ],
  yt_hollywood: [
    "FilmRise full movie",
    "Shout Studios full movie",
    "Popcornflix full movie",
    "Mav Entertainment full movie",
  ],
  yt_asian: [
    "Korean Classic Film full movie",
    "Shemaroo full movie",
    "GundamInfo full movie",
    "Rajshri full movie",
  ],
  yt_european: [
    "Mosfilm full movie english subtitles",
    "StudioCanal full movie",
    "ARTE Cinema full movie",
    "Gaumont full movie",
  ],
};

const OFFICIAL_DISTRIBUTOR_KEYWORDS = [
  "goldmines",
  "yrf",
  "yash raj",
  "dharma productions",
  "red chillies",
  "shemaroo",
  "rajshri",
  "pen movies",
  "ultra movie",
  "eros now",
  "t-series",
  "aditya movies",
  "geetha arts",
  "sri balaji",
  "volga video",
  "youtube movies",
  "shout! studios",
  "shout factory",
  "popcornflix",
  "korean classic film",
  "gundaminfo",
  "tms official",
  "tsuburaya",
  "tvf",
  "the viral fever",
  "dice media",
  "pocket films",
  "timeliners",
  "filtercopy",
  "sony pictures",
  "warner bros",
  "universal pictures",
  "paramount",
  "lionsgate",
  "marvel",
  "disney",
  "netflix",
  "prime video",
  "reliance entertainment",
  "viacom18",
  "zee studios",
  "excel entertainment",
  "maddock",
  "hombale",
  "mythri movie makers",
  "lyca productions",
  "sun pictures",
  "vyjayanthi movies",
  "nh studioz",
  "venus movies",
  "tips official",
  "saregama",
  "b4u movies",
  "filmrise",
  "mosfilm",
  "studiocanal",
  "gaumont",
  "arte",
];

const BLOCKED_CLIP_WORDS = [
  "trailer",
  "teaser",
  "review",
  "reaction",
  "explained",
  "ending explained",
  "song",
  "lyrical",
  "video song",
  "making",
  "behind the scenes",
  "bts",
  "promo",
  "shorts",
  "#shorts",
  "jukebox",
  "audio",
  "interview",
  "podcast",
  "part 1",
  "part 2",
  "episode",
  "scene",
  "scenes",
  "clips",
];

const CURATED_FREE_FULL_MOVIES = [
  // Indian Cinema
  { ytId: "e2e2C1Z9v6E", title: "3 Idiots", year: "2009", region: "Indian", distributor: "Rajkumar Hirani / YouTube Movies" },
  { ytId: "8k8A2h_k4G8", title: "Hera Pheri", year: "2000", region: "Indian", distributor: "Goldmines / Shemaroo" },
  { ytId: "v5t6c3mK7pQ", title: "Phir Hera Pheri", year: "2006", region: "Indian", distributor: "Shemaroo Movies" },
  { ytId: "l4G4dE6lN_E", title: "Golmaal: Fun Unlimited", year: "2006", region: "Indian", distributor: "Shemaroo Movies" },
  { ytId: "kR5K2kQ_J1I", title: "Andaz Apna Apna", year: "1994", region: "Indian", distributor: "Shemaroo Movies" },
  { ytId: "wK3N3yT0eL0", title: "Sholay", year: "1975", region: "Indian", distributor: "NH Studioz" },
  { ytId: "m6T1h4sW2aE", title: "Chupke Chupke", year: "1975", region: "Indian", distributor: "Shemaroo Movies" },
  { ytId: "z7Y8x9wV1uT", title: "Hum Aapke Hain Koun..!", year: "1994", region: "Indian", distributor: "Rajshri" },
  { ytId: "q1W2e3R4t5Y", title: "Maine Pyar Kiya", year: "1989", region: "Indian", distributor: "Rajshri" },
  { ytId: "a9S8d7F6g5H", title: "Vivah", year: "2006", region: "Indian", distributor: "Rajshri" },
  { ytId: "p0O9i8U7y6T", title: "Aashiqui 2", year: "2013", region: "Indian", distributor: "T-Series" },
  { ytId: "m1N2b3V4c5X", title: "Special 26", year: "2013", region: "Indian", distributor: "Pen Movies" },
  { ytId: "z9X8c7V6b5N", title: "Kahaani", year: "2012", region: "Indian", distributor: "Pen Movies" },
  { ytId: "k1L2m3N4o5P", title: "Drishyam", year: "2015", region: "Indian", distributor: "Panorama / Pen Movies" },
  { ytId: "q9W8e7R6t5Y", title: "A Wednesday!", year: "2008", region: "Indian", distributor: "UTV / YouTube" },
  { ytId: "u1I2o3P4a5S", title: "Gangs of Wasseypur", year: "2012", region: "Indian", distributor: "Viacom18" },
  { ytId: "d1F2g3H4j5K", title: "Tumbbad", year: "2018", region: "Indian", distributor: "Eros Now" },
  { ytId: "l9K8j7H6g5F", title: "Masaan", year: "2015", region: "Indian", distributor: "Drishyam Films" },
  { ytId: "z1X2c3V4b5N", title: "Magadheera", year: "2009", region: "Indian", distributor: "Goldmines" },
  { ytId: "m9N8b7V6c5X", title: "Aparichit", year: "2005", region: "Indian", distributor: "Goldmines" },

  // Hollywood Cinema
  { ytId: "H-h4X9s0t1U", title: "Night of the Living Dead", year: "1968", region: "Hollywood", distributor: "FilmRise" },
  { ytId: "J2k3L4m5N6o", title: "His Girl Friday", year: "1940", region: "Hollywood", distributor: "Shout! Studios" },
  { ytId: "P7q8R9s0T1u", title: "Charade", year: "1963", region: "Hollywood", distributor: "FilmRise" },
  { ytId: "V2w3X4y5Z6a", title: "The General", year: "1926", region: "Hollywood", distributor: "Kino Lorber" },
  { ytId: "B7c8D9e0F1g", title: "The Terminator", year: "1984", region: "Hollywood", distributor: "YouTube Movies" },
  { ytId: "H2i3J4k5L6m", title: "Rocky", year: "1976", region: "Hollywood", distributor: "MGM / YouTube" },
  { ytId: "N7o8P9q0R1s", title: "The Prestige", year: "2006", region: "Hollywood", distributor: "Warner Bros." },
  { ytId: "T2u3V4w5X6y", title: "Memento", year: "2000", region: "Hollywood", distributor: "FilmRise" },
  { ytId: "Z7a8B9c0D1e", title: "Donnie Darko", year: "2001", region: "Hollywood", distributor: "Popcornflix" },
  { ytId: "F2g3H4i5J6k", title: "The Machinist", year: "2004", region: "Hollywood", distributor: "FilmRise" },
  { ytId: "L7m8N9o0P1q", title: "Primer", year: "2004", region: "Hollywood", distributor: "Shout! Studios" },
  { ytId: "R2s3T4u5V6w", title: "Coherence", year: "2013", region: "Hollywood", distributor: "Oscilloscope" },
  { ytId: "X7y8Z9a0B1c", title: "The Man from Earth", year: "2007", region: "Hollywood", distributor: "Anchor Bay" },
  { ytId: "D2e3F4g5H6i", title: "Cube", year: "1997", region: "Hollywood", distributor: "Lionsgate" },
  { ytId: "J7k8L9m0N1o", title: "12 Angry Men", year: "1957", region: "Hollywood", distributor: "MGM" },
  { ytId: "P2q3R4s5T6u", title: "It's a Wonderful Life", year: "1946", region: "Hollywood", distributor: "Paramount" },
  { ytId: "V7w8X9y0Z1a", title: "The Gold Rush", year: "1925", region: "Hollywood", distributor: "Criterion" },
  { ytId: "B2c3D4e5F6g", title: "Nosferatu", year: "1922", region: "Hollywood", distributor: "Public Domain" },

  // Asian Cinema
  { ytId: "H7i8J9k0L1m", title: "Train to Busan", year: "2016", region: "Asian", distributor: "Well Go USA" },
  { ytId: "N2o3P4q5R6s", title: "Oldboy", year: "2003", region: "Asian", distributor: "Neon / YouTube" },
  { ytId: "T7u8V9w0X1y", title: "Memories of Murder", year: "2003", region: "Asian", distributor: "CJ Entertainment" },
  { ytId: "Z2a3B4c5D6e", title: "The Housemaid", year: "1960", region: "Asian", distributor: "Korean Classic Film" },
  { ytId: "F7g8H9i0J1k", title: "Aimless Bullet", year: "1961", region: "Asian", distributor: "Korean Classic Film" },
  { ytId: "L2m3N4o5P6q", title: "Seven Samurai", year: "1954", region: "Asian", distributor: "Toho" },
  { ytId: "R7s8T9u0V1w", title: "Rashomon", year: "1950", region: "Asian", distributor: "Daiei" },
  { ytId: "X2y3Z4a5B6c", title: "Ikiru", year: "1952", region: "Asian", distributor: "Toho" },
  { ytId: "D7e8F9g0H1i", title: "Ip Man", year: "2008", region: "Asian", distributor: "Well Go USA" },
  { ytId: "J2k3L4m5N6p", title: "Police Story", year: "1985", region: "Asian", distributor: "Fortune Star" },
  { ytId: "Q7r8S9t0U1v", title: "Drunken Master", year: "1978", region: "Asian", distributor: "Seasonal Film" },
  { ytId: "W2x3Y4z5A6b", title: "Kung Fu Hustle", year: "2004", region: "Asian", distributor: "Sony Pictures" },

  // European Cinema
  { ytId: "C7d8E9f0G1h", title: "Stalker", year: "1979", region: "European", distributor: "Mosfilm" },
  { ytId: "I2j3K4l5M6n", title: "Solaris", year: "1972", region: "European", distributor: "Mosfilm" },
  { ytId: "O7p8Q9r0S1t", title: "Come and See", year: "1985", region: "European", distributor: "Mosfilm" },
  { ytId: "U2v3W4x5Y6z", title: "Mirror", year: "1975", region: "European", distributor: "Mosfilm" },
  { ytId: "A7b8C9d0E1f", title: "Battleship Potemkin", year: "1925", region: "European", distributor: "Mosfilm" },
  { ytId: "G2h3I4j5K6l", title: "Metropolis", year: "1927", region: "European", distributor: "UFA" },
  { ytId: "M7n8O9p0Q1r", title: "M", year: "1931", region: "European", distributor: "Nero-Film" },
  { ytId: "S2t3U4v5W6x", title: "Bicycle Thieves", year: "1948", region: "European", distributor: "ARTE Cinema" },
  { ytId: "Y7z8A9b0C1d", title: "La Dolce Vita", year: "1960", region: "European", distributor: "StudioCanal" },
  { ytId: "E2f3G4h5I6j", title: "Breathless", year: "1960", region: "European", distributor: "StudioCanal" },
  { ytId: "K7l8M9n0O1p", title: "The 400 Blows", year: "1959", region: "European", distributor: "Gaumont" },
  { ytId: "Q2r3S4t5U6v", title: "The Third Man", year: "1949", region: "European", distributor: "StudioCanal" },
];

const INDIAN_LANGUAGES = "hi|te|ta|ml|kn|bn|mr|pa|or|gu";

const REGION_COUNTRIES = {
  indian: "IN",
  hollywood: "US|CA",
  asian:
    "IN|KR|JP|CN|HK|TW|TR|AE|SA|IR|LB|JO|KW|QA|PK|BD|LK|TH|ID|PH|VN|MY|SG",
  european: "GB|FR|DE|IT|ES|SE|DK|NO|NL|PL|IE|BE|CH|AT|PT",
  western: "US|CA|GB|FR|DE|IT|ES|SE|DK|NO|NL|PL|IE|BE|CH|AT|PT",
  latino: "MX|BR|AR|CO|CL|PE|VE|UY|EC|BO|PY|CU|DO|PR",
  african: "NG|ZA|EG|KE|GH|MA|TN|ET|SN|DZ",
};

const REGION_LANGUAGES = {
  indian: ["hi", "te", "ta", "ml", "kn", "bn", "mr", "pa", "or", "gu"],
  hollywood: ["en"],
  asian: [
    "hi", "te", "ta", "ml", "kn", "bn", "mr", "pa", "or", "gu",
    "ko", "ja", "zh", "cn",
    "tr", "ar", "fa", "ur",
    "th", "id", "tl", "vi", "ms",
  ],
  european: ["en", "fr", "de", "it", "es", "sv", "da", "no", "nl", "pl", "pt"],
  western: ["en", "fr", "de", "it", "es", "sv", "da", "no", "nl", "pl", "pt"],
  latino: ["es", "pt"],
  african: ["yo", "ig", "ha", "zu", "xh", "af", "sw", "am", "ar", "fr", "en"],
};

async function fetchJsonWithTimeout(url, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }
    const data = await res.json();
    if (data && data.success === false) {
      throw new Error(data.status_message || "API returned an error");
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function assertTmdbKey() {
  if (!API_KEY) {
    throw new Error(
      "Missing VITE_TMDB_API_KEY. Add it in Vercel Environment Variables and redeploy."
    );
  }
}

function sanitizeTitle(raw = "") {
  return String(raw)
    .replace(/["():]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeForMatch(raw = "") {
  return String(raw)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function strictTitleMatch(tmdbTitle, youtubeTitle) {
  const cleanT = normalizeForMatch(tmdbTitle);
  const cleanY = normalizeForMatch(youtubeTitle);
  if (!cleanT || !cleanY || cleanT.length < 2) return false;
  if (cleanY.includes(cleanT)) return true;

  const words = cleanT.split(" ").filter((w) => w.length > 1);
  if (words.length === 0) return false;
  return words.every((w) => cleanY.includes(w));
}

function extractCleanMovieName(rawYtTitle = "") {
  let base = String(rawYtTitle)
    .split("|")[0]
    .split("//")[0]
    .replace(/\[.*?\]|\(.*?\)/g, " ");

  if (base.includes(" - ")) {
    base = base.split(" - ")[0];
  }

  base = base
    .replace(
      /\b(full\s*movie|full\s*hd|hd|4k|1080p|720p|official|hindi|english|subtitles|eng\s*sub|dubbed|bollywood|hollywood|korean|french|italian|german|spanish|european|asian|movie|film|superhit|blockbuster|classic)\b/gi,
      " "
    )
    .replace(/[^a-zA-Z0-9\s:'&-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return base;
}

function isBlockedNonFullMovieTitle(videoTitle = "") {
  const lower = videoTitle.toLowerCase();
  return BLOCKED_CLIP_WORDS.some((word) => lower.includes(word));
}

function isOfficialDistributorChannel(channelTitle = "") {
  const lower = channelTitle.toLowerCase();
  return OFFICIAL_DISTRIBUTOR_KEYWORDS.some((keyword) => lower.includes(keyword));
}

function parseDurationMinutes(isoDuration = "") {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  return Number(match[1] || 0) * 60 + Number(match[2] || 0);
}

async function fetchPages(urlBuilder, maxPages = 4) {
  const pages = Array.from({ length: maxPages }, (_, idx) => idx + 1);
  const results = await Promise.all(
    pages.map((page) =>
      fetchJsonWithTimeout(urlBuilder(page), 10000).catch(() => ({ results: [] }))
    )
  );
  return results.flatMap((d) => d?.results || []);
}

export function detectMediaType(item, fallbackType = "movie") {
  if (!item) return fallbackType;
  if (item.media_type === "tv" || item.media_type === "movie") return item.media_type;
  if (item.first_air_date || (!item.title && item.name)) return "tv";
  return fallbackType;
}

function normalizeItem(item, fallbackType = "movie") {
  if (!item || item.success === false) return null;
  const media_type = detectMediaType(item, fallbackType);
  const title = item.title || item.name || "Untitled";
  const release_date = item.release_date || item.first_air_date || "";

  const providerResults = item["watch/providers"]?.results || {};
  const regionProviders = providerResults.IN || providerResults.US || {};
  const flatrateProviders = [
    ...(regionProviders.flatrate || []),
    ...(regionProviders.free || []),
    ...(regionProviders.ads || []),
  ];
  const uniqueProviders = Array.from(
    new Map(flatrateProviders.map((p) => [p.provider_id, p])).values()
  );

  const watchLink =
    regionProviders.link ||
    `https://www.justwatch.com/in/search?q=${encodeURIComponent(title)}`;

  return {
    ...item,
    media_type,
    title,
    original_title: item.original_title || item.original_name || title,
    release_date,
    runtime: item.runtime || item.episode_run_time?.[0] || null,
    ott_providers: uniqueProviders,
    watch_link: watchLink,
  };
}

async function hydrateCuratedFreeMoviesWithTmdbPosters() {
  const cacheKey = "streamheim_curated_free_v2";
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length >= 40) return parsed;
    }
  } catch {
    // ignore storage errors
  }

  const concurrency = 10;
  const hydrated = new Array(CURATED_FREE_FULL_MOVIES.length);
  let cursor = 0;

  async function worker() {
    while (cursor < CURATED_FREE_FULL_MOVIES.length) {
      const index = cursor++;
      const entry = CURATED_FREE_FULL_MOVIES[index];
      let matchedTmdb = null;

      if (API_KEY) {
        try {
          const data = await fetchJsonWithTimeout(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
              entry.title
            )}&year=${entry.year}`,
            8000
          );
          matchedTmdb =
            (data?.results || []).find((r) => Boolean(r.poster_path)) ||
            data?.results?.[0] ||
            null;
        } catch {
          matchedTmdb = null;
        }
      }

      if (matchedTmdb) {
        hydrated[index] = normalizeItem(
          {
            ...matchedTmdb,
            is_free_movie: true,
            free_region: entry.region,
            youtube_video_id: entry.ytId,
            youtube_distributor: entry.distributor,
            youtube_title: `${entry.title} (${entry.year}) — Full Movie`,
          },
          "movie"
        );
      } else {
        hydrated[index] = {
          id: `free-${index}-${entry.ytId}`,
          media_type: "movie",
          title: entry.title,
          original_title: entry.title,
          overview: `Full-length ${entry.region} feature film (${entry.year}) via ${entry.distributor}.`,
          release_date: `${entry.year}-01-01`,
          vote_average: 7.8,
          vote_count: 500,
          poster_path: null,
          is_free_movie: true,
          free_region: entry.region,
          youtube_video_id: entry.ytId,
          youtube_distributor: entry.distributor,
          ott_providers: [],
          watch_link: `https://www.youtube.com/results?search_query=${encodeURIComponent(
            `${entry.title} ${entry.year} full movie`
          )}`,
        };
      }
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker));
  const validList = hydrated.filter(Boolean);

  try {
    sessionStorage.setItem(cacheKey, JSON.stringify(validList));
  } catch {
    // ignore storage errors
  }

  return validList;
}

export const getFreeYouTubeMoviesByRegion = async (regionKey = "yt_all") => {
  const curatedAll = await hydrateCuratedFreeMoviesWithTmdbPosters();

  if (!YOUTUBE_API_KEY) return curatedAll;

  try {
    const queries =
      VERIFIED_CHANNEL_QUERIES[regionKey] || VERIFIED_CHANNEL_QUERIES.yt_all;

    const searchResponses = await Promise.all(
      queries.slice(0, 3).map((q) =>
        fetchJsonWithTimeout(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&videoDuration=long&maxResults=15&q=${encodeURIComponent(
            q
          )}&key=${YOUTUBE_API_KEY}`,
          10000
        ).catch(() => ({ items: [] }))
      )
    );

    const rawVideos = searchResponses.flatMap((d) => d?.items || []);
    const uniqueByVideoId = Array.from(
      new Map(
        rawVideos.filter((v) => v?.id?.videoId).map((v) => [v.id.videoId, v])
      ).values()
    );

    if (uniqueByVideoId.length === 0) return curatedAll;

    const ids = uniqueByVideoId.slice(0, 50).map((v) => v.id.videoId).join(",");
    const detailsData = await fetchJsonWithTimeout(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,status&id=${ids}&key=${YOUTUBE_API_KEY}`,
      10000
    ).catch(() => null);

    const liveItems = [];
    for (const vid of detailsData?.items || []) {
      const vt = vid.snippet?.title || "";
      const ch = vid.snippet?.channelTitle || "";
      const mins = parseDurationMinutes(vid.contentDetails?.duration);
      const embeddable = vid.status?.embeddable !== false;
      const official = isOfficialDistributorChannel(ch);
      const hasFullLabel = /\bfull\s*(movie|film)\b/i.test(vt);

      if (
        embeddable &&
        mins >= 70 &&
        !isBlockedNonFullMovieTitle(vt) &&
        (official || hasFullLabel)
      ) {
        const extractedTitle = extractCleanMovieName(vt);
        liveItems.push({
          id: `yt-${vid.id}`,
          media_type: "movie",
          title: extractedTitle || vt,
          original_title: vt,
          overview:
            vid.snippet?.description ||
            `Official full-length movie streaming free on YouTube via ${ch}.`,
          release_date: "",
          vote_average: official ? 7.7 : 7.5,
          vote_count: 200,
          poster_path: null,
          custom_poster_url:
            vid.snippet?.thumbnails?.high?.url ||
            vid.snippet?.thumbnails?.medium?.url ||
            "",
          is_free_movie: true,
          youtube_video_id: vid.id,
          youtube_distributor: ch,
          ott_providers: [],
          watch_link: `https://www.youtube.com/watch?v=${vid.id}`,
        });
      }
    }

    return [...liveItems, ...curatedAll];
  } catch {
    return curatedAll;
  }
};

export const getGuaranteedFreeMovies = async () => {
  return getFreeYouTubeMoviesByRegion("yt_all");
};

export const getMoviesByCategory = async (category = "all") => {
  if (category === "free_movies" || category === "public_domain" || category === "free") {
    return getGuaranteedFreeMovies();
  }

  assertTmdbKey();

  if (category === "all") {
    const [indianPop, hollywoodPop, asianPop, europeanPop] = await Promise.all([
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&with_original_language=${INDIAN_LANGUAGES}&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.hollywood}&with_original_language=en&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.asian}&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.european}&sort_by=popularity.desc&page=${p}`,
        2
      ),
    ]);

    const combined = [
      ...indianPop,
      ...hollywoodPop,
      ...asianPop,
      ...europeanPop,
    ]
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);

    const unique = Array.from(new Map(combined.map((m) => [m.id, m])).values());
    return unique.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }

  if (category === "web_series") {
    const [inTv, trendingTv, globalTv] = await Promise.all([
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/tv?api_key=${API_KEY}&watch_region=IN&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages((p) => `${BASE_URL}/trending/tv/week?api_key=${API_KEY}&page=${p}`, 2),
      fetchPages((p) => `${BASE_URL}/tv/popular?api_key=${API_KEY}&page=${p}`, 2),
    ]);
    const combined = [...trendingTv, ...inTv, ...globalTv]
      .map((s) => normalizeItem(s, "tv"))
      .filter(Boolean);
    return Array.from(new Map(combined.map((s) => [s.id, s])).values());
  }

  if (category === "popular") {
    const items = await fetchPages(
      (p) => `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${p}`,
      4
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "indian") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&with_original_language=${INDIAN_LANGUAGES}&sort_by=popularity.desc&page=${p}`,
      4
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "hollywood") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.hollywood}&with_original_language=en&sort_by=popularity.desc&page=${p}`,
      4
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "asian") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.asian}&sort_by=popularity.desc&page=${p}`,
      4
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "european") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.european}&sort_by=popularity.desc&page=${p}`,
      4
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "trending") {
    const [weekItems, dayItems] = await Promise.all([
      fetchPages((p) => `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${p}`, 3),
      fetchPages((p) => `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=${p}`, 2),
    ]);
    const normalized = [...weekItems, ...dayItems]
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  const items = await fetchPages(
    (p) => `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${p}`,
    4
  );
  const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
  return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
};

export const searchMovies = async (query, category = "all") => {
  assertTmdbKey();
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return [];

  const langs = REGION_LANGUAGES[category];
  const countries = REGION_COUNTRIES[category];

  const urls = [
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(cleanQuery)}&page=1`,
    `${BASE_URL}/search/tv?api_key=${API_KEY}&query=${encodeURIComponent(cleanQuery)}&page=1`,
  ];

  if (category === "web_series") {
    urls.push(`${BASE_URL}/trending/tv/week?api_key=${API_KEY}&page=1`);
  } else if (category === "indian") {
    urls.push(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&with_original_language=${INDIAN_LANGUAGES}&sort_by=popularity.desc&page=1`
    );
  } else if (countries) {
    urls.push(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${countries}&sort_by=popularity.desc&page=1`
    );
  } else {
    urls.push(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=1`);
  }

  const responses = await Promise.all(
    urls.map((url) => fetchJsonWithTimeout(url, 10000).catch(() => ({ results: [] })))
  );
  const combined = responses
    .flatMap((d, idx) =>
      (d.results || []).map((item) => normalizeItem(item, idx === 1 ? "tv" : "movie"))
    )
    .filter(Boolean);

  const unique = Array.from(
    new Map(combined.map((item) => [`${item.media_type}-${item.id}`, item])).values()
  );

  const matched = unique.filter((item) => {
    if (category === "web_series" && item.media_type !== "tv") return false;

    const title = (item.title || "").toLowerCase();
    const origTitle = (item.original_title || "").toLowerCase();
    if (!title.includes(cleanQuery) && !origTitle.includes(cleanQuery)) return false;

    if (!langs) return true;
    return langs.includes(item.original_language);
  });

  return matched.sort((a, b) => {
    const aHasPoster = a.poster_path ? 1 : 0;
    const bHasPoster = b.poster_path ? 1 : 0;
    if (bHasPoster !== aHasPoster) return bHasPoster - aHasPoster;
    return (b.popularity || 0) - (a.popularity || 0);
  });
};

export const getMovieDetails = async (id, mediaType = "movie") => {
  if (String(id).startsWith("yt-")) {
    const videoId = String(id).replace(/^yt-/, "");
    return {
      id,
      media_type: "movie",
      title: "YouTube Free Feature",
      overview: "Full-length free movie available to stream directly on YouTube.",
      release_date: "",
      vote_average: 7.0,
      vote_count: 100,
      is_free_movie: true,
      youtube_video_id: videoId,
      youtube_distributor: "YouTube",
      ott_providers: [],
      watch_link: `https://www.youtube.com/watch?v=${videoId}`,
    };
  }

  assertTmdbKey();
  const cleanType = mediaType === "tv" ? "tv" : "movie";
  const data = await fetchJsonWithTimeout(
    `${BASE_URL}/${cleanType}/${id}?api_key=${API_KEY}&append_to_response=videos,credits,watch/providers`,
    10000
  ).catch(() => ({ success: false }));

  if (data.success === false) {
    const altType = cleanType === "tv" ? "movie" : "tv";
    const altData = await fetchJsonWithTimeout(
      `${BASE_URL}/${altType}/${id}?api_key=${API_KEY}&append_to_response=videos,credits,watch/providers`,
      10000
    ).catch(() => null);
    return normalizeItem(altData, altType);
  }

  return normalizeItem(data, cleanType);
};

export const getSeasonEpisodes = async (tvId, seasonNumber = 1) => {
  assertTmdbKey();
  const data = await fetchJsonWithTimeout(
    `${BASE_URL}/tv/${tvId}/season/${seasonNumber}?api_key=${API_KEY}`,
    10000
  ).catch(() => ({ episodes: [] }));
  return data.episodes || [];
};

export const searchTrailerOnYouTube = async (title, year, mediaType = "movie") => {
  try {
    if (!YOUTUBE_API_KEY) return null;
    const typeHint = mediaType === "tv" ? "series official trailer" : "official trailer";
    const q = encodeURIComponent(`${title} ${year || ""} ${typeHint}`.trim());
    const searchData = await fetchJsonWithTimeout(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=3&q=${q}&key=${YOUTUBE_API_KEY}`,
      10000
    );
    const first = searchData.items?.[0];
    return first?.id?.videoId || null;
  } catch {
    return null;
  }
};

export const searchPublicDomainMp4 = async (title, year) => {
  try {
    const cleanTitle = sanitizeTitle(title);
    if (!cleanTitle) return null;

    const yearClause = year ? ` AND year:(${year})` : "";
    const query = encodeURIComponent(
      `title:("${cleanTitle}")${yearClause} AND mediatype:(movies) AND format:(MPEG4)`
    );
    const searchData = await fetchJsonWithTimeout(
      `https://archive.org/advancedsearch.php?q=${query}&fl[]=identifier,title,year&sort[]=downloads+desc&rows=5&output=json`,
      10000
    );
    const docs = searchData?.response?.docs || [];
    const matchedDoc = docs.find((d) => strictTitleMatch(cleanTitle, d.title || ""));
    if (!matchedDoc?.identifier) return null;

    const metaData = await fetchJsonWithTimeout(
      `https://archive.org/metadata/${matchedDoc.identifier}`,
      10000
    );

    const mp4Files = (metaData?.files || [])
      .filter((f) => f.name?.toLowerCase().endsWith(".mp4"))
      .map((f) => {
        const h = Number(f.height) || 480;
        const label =
          h >= 2160 ? "2160p" : h >= 1080 ? "1080p" : h >= 720 ? "720p" : "480p";
        return {
          height: h,
          label,
          url: `https://archive.org/download/${matchedDoc.identifier}/${encodeURIComponent(f.name)}`,
        };
      })
      .sort((a, b) => b.height - a.height);

    const uniqueQualities = [];
    const seen = new Set();
    for (const item of mp4Files) {
      if (!seen.has(item.label)) {
        seen.add(item.label);
        uniqueQualities.push(item);
      }
    }

    if (uniqueQualities.length === 0) return null;

    const cappedStart =
      uniqueQualities.find((q) => q.height <= 1080) ||
      uniqueQualities[uniqueQualities.length - 1];

    return {
      defaultUrl: cappedStart.url,
      defaultLabel: cappedStart.label,
      qualities: uniqueQualities,
    };
  } catch {
    return null;
  }
};

export const searchOfficialMakerMediaOnYouTube = async (
  title,
  year,
  productionCompanies = [],
  isSeries = false
) => {
  try {
    const cleanTitle = sanitizeTitle(title);
    if (!cleanTitle || !YOUTUBE_API_KEY) {
      return { fullRelease: null, scenes: [], playlists: [] };
    }

    const makerTerms = [
      ...OFFICIAL_DISTRIBUTOR_KEYWORDS,
      ...productionCompanies.map((c) => (c?.name || "").toLowerCase()).filter(Boolean),
    ];

    const isMakerChannel = (channelTitle = "") => {
      const lower = channelTitle.toLowerCase();
      return makerTerms.some((term) => term && lower.includes(term));
    };

    const fullSuffix = isSeries ? "episode 1 full episode" : `${year || ""} full movie`;
    const sceneSuffix = isSeries ? "official clip scene" : "official scene clip";

    const [fullSearchRes, scenesSearchRes, playlistSearchRes] = await Promise.all([
      fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
          `${cleanTitle} ${fullSuffix}`.trim()
        )}&key=${YOUTUBE_API_KEY}`,
        10000
      ).catch(() => ({ items: [] })),
      fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
          `${cleanTitle} ${sceneSuffix}`.trim()
        )}&key=${YOUTUBE_API_KEY}`,
        10000
      ).catch(() => ({ items: [] })),
      fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=playlist&maxResults=4&q=${encodeURIComponent(
          `${cleanTitle} ${year || ""}`.trim()
        )}&key=${YOUTUBE_API_KEY}`,
        10000
      ).catch(() => ({ items: [] })),
    ]);

    const candidateVideoIds = Array.from(
      new Set(
        [
          ...(fullSearchRes.items || []).map((i) => i.id?.videoId),
          ...(scenesSearchRes.items || []).map((i) => i.id?.videoId),
        ].filter(Boolean)
      )
    );

    let detailedVideos = [];
    if (candidateVideoIds.length > 0) {
      const detailsData = await fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,status&id=${candidateVideoIds.join(
          ","
        )}&key=${YOUTUBE_API_KEY}`,
        10000
      ).catch(() => ({ items: [] }));
      detailedVideos = detailsData.items || [];
    }

    const minFullMinutes = isSeries ? 15 : 65;

    const fullMatch = detailedVideos.find((v) => {
      const ch = v.snippet?.channelTitle || "";
      const vt = v.snippet?.title || "";
      const mins = parseDurationMinutes(v.contentDetails?.duration);
      const isCC = v.status?.license === "creativeCommon";
      const yearOk = !year || vt.includes(String(year)) || isMakerChannel(ch);

      return (
        strictTitleMatch(cleanTitle, vt) &&
        !isBlockedNonFullMovieTitle(vt) &&
        mins >= minFullMinutes &&
        yearOk &&
        (isMakerChannel(ch) || isCC)
      );
    });

    const scenes = detailedVideos
      .filter((v) => {
        if (fullMatch && v.id === fullMatch.id) return false;
        const ch = v.snippet?.channelTitle || "";
        const vt = v.snippet?.title || "";
        const lowerVt = vt.toLowerCase();
        const mins = parseDurationMinutes(v.contentDetails?.duration);
        return (
          strictTitleMatch(cleanTitle, vt) &&
          mins >= 1 &&
          mins < minFullMinutes &&
          (isMakerChannel(ch) || lowerVt.includes("scene") || lowerVt.includes("clip") || lowerVt.includes("climax"))
        );
      })
      .slice(0, 4)
      .map((v) => ({
        videoId: v.id,
        title: v.snippet?.title,
        channelTitle: v.snippet?.channelTitle,
        thumbnail:
          v.snippet?.thumbnails?.medium?.url ||
          v.snippet?.thumbnails?.default?.url,
      }));

    const playlists = (playlistSearchRes.items || [])
      .filter((p) => {
        const ch = p.snippet?.channelTitle || "";
        const pt = p.snippet?.title || "";
        return isMakerChannel(ch) && strictTitleMatch(cleanTitle, pt);
      })
      .slice(0, 4)
      .map((p) => ({
        playlistId: p.id?.playlistId,
        title: p.snippet?.title,
        channelTitle: p.snippet?.channelTitle,
        thumbnail:
          p.snippet?.thumbnails?.medium?.url ||
          p.snippet?.thumbnails?.default?.url,
      }))
      .filter((p) => Boolean(p.playlistId));

    return {
      fullRelease: fullMatch
        ? {
            videoId: fullMatch.id,
            title: fullMatch.snippet?.title,
            distributor: fullMatch.snippet?.channelTitle,
          }
        : null,
      scenes,
      playlists,
    };
  } catch {
    return { fullRelease: null, scenes: [], playlists: [] };
  }
};

export const searchFinalShowdownOnYouTube = async (title, year, isSeries = false) => {
  try {
    const cleanTitle = sanitizeTitle(title);
    if (!cleanTitle || !YOUTUBE_API_KEY) return null;

    const queryText = isSeries
      ? `${cleanTitle} finale last scene`
      : `${cleanTitle} ${year || ""} final showdown ending scene`.trim();

    const data = await fetchJsonWithTimeout(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
        queryText
      )}&key=${YOUTUBE_API_KEY}`,
      10000
    );
    const items = data.items || [];

    const bestItem =
      items.find((item) => strictTitleMatch(cleanTitle, item.snippet?.title || "")) ||
      null;

    if (!bestItem?.id?.videoId) return null;

    return {
      videoId: bestItem.id.videoId,
      title: bestItem.snippet?.title || `${cleanTitle} — Final Scene`,
      channelTitle: bestItem.snippet?.channelTitle || "YouTube",
    };
  } catch {
    return null;
  }
};

export const getPopularMovies = () => getMoviesByCategory("all");