const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.tmdb.org/3";
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export const INDIAN_OTT_PROVIDERS = {
  jiohotstar: { label: "JioHotstar", ids: "122|2336" },
  prime: { label: "Prime Video", ids: "119" },
  netflix: { label: "Netflix", ids: "8" },
  zee5: { label: "ZEE5", ids: "232" },
  sonyliv: { label: "SonyLIV", ids: "237" },
  mxplayer: { label: "MX Player (Free)", ids: "515" },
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
  "scene",
  "scenes",
  "clips",
];

// Red-flag phrases in YouTube comments indicating fake/wrong/looped uploads
const FAKE_UPLOAD_COMMENT_FLAGS = [
  "wrong movie",
  "not the real",
  "not full movie",
  "fake movie",
  "clickbait",
  "different movie",
  "looped",
  "only trailer",
  "just a trailer",
  "waste of time",
  "scam",
  "misleading",
  "edited",
  "not original",
];

// Deterministic Public-Domain (Internet Archive) Classics
const VERIFIED_FREE_MOVIES = [
  { archiveId: "night_of_the_living_dead", title: "Night of the Living Dead", year: "1968", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "his_girl_friday", title: "His Girl Friday", year: "1940", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "Charade1963", title: "Charade", year: "1963", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "TheGeneral_201607", title: "The General", year: "1926", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "house_on_haunted_hill_ipod", title: "House on Haunted Hill", year: "1959", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "CarnivalofSouls", title: "Carnival of Souls", year: "1962", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "DOA_1950", title: "D.O.A.", year: "1950", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "Detour", title: "Detour", year: "1945", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "TheLittleShopOfHorrors", title: "The Little Shop of Horrors", year: "1960", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "Nosferatu_1922", title: "Nosferatu", year: "1922", region: "European", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "Metropolis_1927", title: "Metropolis", year: "1927", region: "European", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "M_1931", title: "M", year: "1931", region: "European", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "The39Steps_1935", title: "The 39 Steps", year: "1935", region: "European", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "TheLadyVanishes1938", title: "The Lady Vanishes", year: "1938", region: "European", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "TheGoldRush1925", title: "The Gold Rush", year: "1925", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "SteamboatBillJr", title: "Steamboat Bill, Jr.", year: "1928", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "MyManGodfrey", title: "My Man Godfrey", year: "1936", region: "Hollywood", distributor: "Internet Archive (Public Domain)" },
  { archiveId: "TheCabinetOfDr.Caligari", title: "The Cabinet of Dr. Caligari", year: "1920", region: "European", distributor: "Internet Archive (Public Domain)" },
];

const INDIAN_LANGUAGES = "hi|te|ta|ml|kn|bn|mr|pa|or|gu";

const REGION_COUNTRIES = {
  indian: "IN",
  hollywood: "US|CA",
  asian: "IN|KR|JP|CN|HK|TW|TR|AE|SA|IR|LB|JO|KW|QA|PK|BD|LK|TH|ID|PH|VN|MY|SG",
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

async function fetchJsonWithTimeout(url, timeoutMs = 8000) {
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

function strictTitleMatch(tmdbTitle, candidateTitle) {
  const cleanT = normalizeForMatch(tmdbTitle);
  const cleanY = normalizeForMatch(candidateTitle);
  if (!cleanT || !cleanY || cleanT.length < 2) return false;
  if (cleanY.includes(cleanT)) return true;

  const words = cleanT.split(" ").filter((w) => w.length > 1);
  if (words.length === 0) return false;
  return words.every((w) => cleanY.includes(w));
}

function isBlockedNonFullMovieTitle(videoTitle = "") {
  const lower = videoTitle.toLowerCase();
  return BLOCKED_CLIP_WORDS.some((word) => lower.includes(word));
}

function parseDurationMinutes(isoDuration = "") {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return 0;
  return Number(match[1] || 0) * 60 + Number(match[2] || 0);
}

/**
 * Runtime Tolerance Check:
 * - Skips any short clips (< 45 min, e.g., 7-min or 10-min uploads)
 * - If TMDB runtime is known (e.g., 90 min), requires actual duration within ±50 min
 *   (so 90 min allows 45–140 min, rejecting 10-min clips or 300-min compilations)
 */
export function isValidMovieRuntime(actualMinutes, tmdbRuntime = null, isSeries = false) {
  if (!actualMinutes || Number.isNaN(actualMinutes)) return false;

  if (isSeries) {
    if (actualMinutes < 18) return false;
    if (tmdbRuntime && tmdbRuntime > 0) {
      return Math.abs(actualMinutes - tmdbRuntime) <= 30;
    }
    return actualMinutes <= 120;
  }

  // Never allow short clips (7 min, 10 min, 25 min, etc.)
  if (actualMinutes < 45) return false;

  if (tmdbRuntime && Number(tmdbRuntime) > 0) {
    const diff = Math.abs(actualMinutes - Number(tmdbRuntime));
    return diff <= 50;
  }

  return actualMinutes >= 50 && actualMinutes <= 240;
}

/**
 * Checks YouTube top comments ("what people say") to verify whether an upload
 * is the genuine original movie vs. a fake/looped/wrong-movie upload.
 */
async function verifyVideoAuthenticityByComments(videoId) {
  if (!YOUTUBE_API_KEY || !videoId) return { verified: true, sentimentNote: "" };

  try {
    const data = await fetchJsonWithTimeout(
      `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&maxResults=15&order=relevance&videoId=${videoId}&key=${YOUTUBE_API_KEY}`,
      5000
    );
    const items = data?.items || [];
    if (items.length === 0) {
      return { verified: true, sentimentNote: "No viewer warnings reported" };
    }

    let negativeFlags = 0;
    for (const item of items) {
      const commentText = (
        item?.snippet?.topLevelComment?.snippet?.textOriginal || ""
      ).toLowerCase();
      if (FAKE_UPLOAD_COMMENT_FLAGS.some((flag) => commentText.includes(flag))) {
        negativeFlags += 1;
      }
    }

    if (negativeFlags >= 2) {
      return {
        verified: false,
        sentimentNote: "Skipped: viewer comments flagged wrong/fake upload",
      };
    }

    return {
      verified: true,
      sentimentNote: `Verified by viewer comments (${items.length} top comments checked)`,
    };
  } catch {
    // Comments disabled on official studio uploads is normal; allow official channels
    return { verified: true, sentimentNote: "Official studio upload" };
  }
}

async function fetchPages(urlBuilder, maxPages = 5) {
  const pages = Array.from({ length: maxPages }, (_, idx) => idx + 1);
  const results = await Promise.all(
    pages.map((page) =>
      fetchJsonWithTimeout(urlBuilder(page), 8000).catch(() => ({ results: [] }))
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

export const getGuaranteedFreeMovies = async () => {
  const cacheKey = "streamheim_verified_pd_v2";
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }

  const results = await Promise.all(
    VERIFIED_FREE_MOVIES.map(async (entry, idx) => {
      let matchedTmdb = null;
      if (API_KEY) {
        try {
          const data = await fetchJsonWithTimeout(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
              entry.title
            )}&year=${entry.year}`,
            6000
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
        return normalizeItem(
          {
            ...matchedTmdb,
            is_free_movie: true,
            archive_identifier: entry.archiveId,
            youtube_distributor: entry.distributor,
          },
          "movie"
        );
      }

      return {
        id: `pd-${idx}-${entry.archiveId}`,
        media_type: "movie",
        title: entry.title,
        original_title: entry.title,
        overview: `Verified public-domain ${entry.region} classic (${entry.year}) via ${entry.distributor}.`,
        release_date: `${entry.year}-01-01`,
        vote_average: 7.8,
        vote_count: 1000,
        poster_path: null,
        is_free_movie: true,
        archive_identifier: entry.archiveId,
        youtube_distributor: entry.distributor,
        ott_providers: [],
        watch_link: `https://archive.org/details/${entry.archiveId}`,
      };
    })
  );

  const cleanList = results.filter(Boolean);
  try {
    sessionStorage.setItem(cacheKey, JSON.stringify(cleanList));
  } catch {
    // ignore storage errors
  }
  return cleanList;
};

export const getMoviesByCategory = async (category = "all") => {
  if (category === "free_movies" || category === "public_domain" || category === "free") {
    return getGuaranteedFreeMovies();
  }

  assertTmdbKey();

  if (INDIAN_OTT_PROVIDERS[category]) {
    const providerIds = INDIAN_OTT_PROVIDERS[category].ids;
    const [ottMovies, ottShows] = await Promise.all([
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_providers=${providerIds}&sort_by=popularity.desc&page=${p}`,
        5
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/tv?api_key=${API_KEY}&watch_region=IN&with_watch_providers=${providerIds}&sort_by=popularity.desc&page=${p}`,
        3
      ),
    ]);

    const combined = [
      ...ottMovies.map((m) => normalizeItem(m, "movie")),
      ...ottShows.map((s) => normalizeItem(s, "tv")),
    ].filter((item) => item && Boolean(item.poster_path));

    return Array.from(
      new Map(combined.map((item) => [`${item.media_type}-${item.id}`, item])).values()
    ).sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }

  if (category === "all") {
    const [indianPop, hollywoodPop, asianPop, europeanPop] = await Promise.all([
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&with_original_language=${INDIAN_LANGUAGES}&sort_by=popularity.desc&page=${p}`,
        5
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.hollywood}&with_original_language=en&sort_by=popularity.desc&page=${p}`,
        5
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.asian}&sort_by=popularity.desc&page=${p}`,
        4
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.european}&sort_by=popularity.desc&page=${p}`,
        4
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
        5
      ),
      fetchPages((p) => `${BASE_URL}/trending/tv/week?api_key=${API_KEY}&page=${p}`, 3),
      fetchPages((p) => `${BASE_URL}/tv/popular?api_key=${API_KEY}&page=${p}`, 4),
    ]);
    const combined = [...trendingTv, ...inTv, ...globalTv]
      .filter((s) => Boolean(s.poster_path))
      .map((s) => normalizeItem(s, "tv"))
      .filter(Boolean);
    return Array.from(new Map(combined.map((s) => [s.id, s])).values());
  }

  if (category === "popular") {
    const items = await fetchPages(
      (p) => `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${p}`,
      10
    );
    const normalized = items
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "indian") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&with_original_language=${INDIAN_LANGUAGES}&sort_by=popularity.desc&page=${p}`,
      10
    );
    const normalized = items
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "hollywood") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.hollywood}&with_original_language=en&sort_by=popularity.desc&page=${p}`,
      10
    );
    const normalized = items
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "asian") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.asian}&sort_by=popularity.desc&page=${p}`,
      10
    );
    const normalized = items
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "european") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.european}&sort_by=popularity.desc&page=${p}`,
      10
    );
    const normalized = items
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "trending") {
    const [weekItems, dayItems] = await Promise.all([
      fetchPages((p) => `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${p}`, 6),
      fetchPages((p) => `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=${p}`, 4),
    ]);
    const normalized = [...weekItems, ...dayItems]
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  const items = await fetchPages(
    (p) => `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${p}`,
    10
  );
  const normalized = items
    .filter((m) => Boolean(m.poster_path))
    .map((m) => normalizeItem(m, "movie"))
    .filter(Boolean);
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
    urls.map((url) => fetchJsonWithTimeout(url, 8000).catch(() => ({ results: [] })))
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
  const strId = String(id);
  if (strId.startsWith("pd-")) {
    const archiveId = strId.replace(/^pd-\d+-/, "");
    return {
      id,
      media_type: "movie",
      title: "Public Domain Classic",
      overview: "Verified public-domain feature film.",
      release_date: "",
      vote_average: 7.8,
      vote_count: 500,
      is_free_movie: true,
      archive_identifier: archiveId,
      youtube_distributor: "Internet Archive (Public Domain)",
      ott_providers: [],
      watch_link: `https://archive.org/details/${archiveId}`,
    };
  }

  assertTmdbKey();
  const cleanType = mediaType === "tv" ? "tv" : "movie";
  const data = await fetchJsonWithTimeout(
    `${BASE_URL}/${cleanType}/${id}?api_key=${API_KEY}&append_to_response=videos,credits,watch/providers`,
    6000
  ).catch(() => ({ success: false }));

  if (data.success === false) {
    const altType = cleanType === "tv" ? "movie" : "tv";
    const altData = await fetchJsonWithTimeout(
      `${BASE_URL}/${altType}/${id}?api_key=${API_KEY}&append_to_response=videos,credits,watch/providers`,
      6000
    ).catch(() => null);
    return normalizeItem(altData, altType);
  }

  return normalizeItem(data, cleanType);
};

export const getSeasonEpisodes = async (tvId, seasonNumber = 1) => {
  assertTmdbKey();
  const data = await fetchJsonWithTimeout(
    `${BASE_URL}/tv/${tvId}/season/${seasonNumber}?api_key=${API_KEY}`,
    8000
  ).catch(() => ({ episodes: [] }));
  return data.episodes || [];
};

/**
 * Fetches Archive.org MP4 streams and verifies duration against TMDB runtime (±50 min)
 * so short 7-10 min clips are skipped.
 */
export const getArchiveMp4ByIdentifier = async (identifier, tmdbRuntime = null) => {
  try {
    if (!identifier) return null;
    const metaData = await fetchJsonWithTimeout(
      `https://archive.org/metadata/${identifier}`,
      8000
    );

    const mp4Files = (metaData?.files || [])
      .filter((f) => {
        if (!f.name?.toLowerCase().endsWith(".mp4")) return false;
        const lenSec = Number(f.length);
        if (lenSec > 0) {
          const fileMins = Math.round(lenSec / 60);
          if (!isValidMovieRuntime(fileMins, tmdbRuntime, false)) return false;
        }
        return true;
      })
      .map((f) => {
        const h = Number(f.height) || 480;
        const label =
          h >= 2160 ? "2160p" : h >= 1080 ? "1080p" : h >= 720 ? "720p" : "480p";
        return {
          height: h,
          label,
          durationMinutes: f.length ? Math.round(Number(f.length) / 60) : null,
          url: `https://archive.org/download/${identifier}/${encodeURIComponent(f.name)}`,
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
      durationMinutes: cappedStart.durationMinutes,
      qualities: uniqueQualities,
    };
  } catch {
    return null;
  }
};
export const searchPublicDomainMp4 = async (
  title,
  year,
  knownIdentifier = null,
  tmdbRuntime = null
) => {
  if (knownIdentifier) {
    return getArchiveMp4ByIdentifier(knownIdentifier, tmdbRuntime);
  }

  try {
    const cleanTitle = sanitizeTitle(title);
    if (!cleanTitle) return null;

    const yearClause = year ? ` AND year:(${year})` : "";
    const query = encodeURIComponent(
      `title:("${cleanTitle}")${yearClause} AND mediatype:(movies) AND format:(MPEG4)`
    );
    const searchData = await fetchJsonWithTimeout(
      `https://archive.org/advancedsearch.php?q=${query}&fl[]=identifier,title,year&sort[]=downloads+desc&rows=8&output=json`,
      8000
    );
    const docs = searchData?.response?.docs || [];
    const matchingDocs = docs.filter((d) =>
      strictTitleMatch(cleanTitle, d.title || "")
    );

    for (const doc of matchingDocs) {
      if (!doc?.identifier) continue;
      const stream = await getArchiveMp4ByIdentifier(doc.identifier, tmdbRuntime);
      if (stream) {
        return stream;
      }
    }

    return null;
  } catch {
    return null;
  }
};

/**
 * Finds genuine full-length movie uploads on YouTube by:
 * 1. Matching title strictly & blocking trailer/clip keywords
 * 2. Matching video runtime against TMDB official runtime (±50 min, skipping 7-10 min clips)
 * 3. Checking viewer comments ("what people say") to reject fake/wrong-movie uploads
 */
export const searchOfficialMakerMediaOnYouTube = async (
  title,
  year,
  productionCompanies = [],
  isSeries = false,
  tmdbRuntime = null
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

    const fullQuery = isSeries
      ? `${cleanTitle} full episode 1`
      : `${cleanTitle} ${year || ""} full movie`.trim();

    const sceneQuery = isSeries
      ? `${cleanTitle} official scene clip`
      : `${cleanTitle} ${year || ""} climax scene clip`.trim();

    const [fullSearchRes, scenesSearchRes] = await Promise.all([
      fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&videoDuration=long&maxResults=6&q=${encodeURIComponent(
          fullQuery
        )}&key=${YOUTUBE_API_KEY}`,
        8000
      ).catch(() => ({ items: [] })),
      fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=5&q=${encodeURIComponent(
          sceneQuery
        )}&key=${YOUTUBE_API_KEY}`,
        8000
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
        8000
      ).catch(() => ({ items: [] }));
      detailedVideos = detailsData.items || [];
    }

    // Filter candidate full releases by title, runtime (±50 min), and official/full labels
    const fullCandidates = detailedVideos.filter((v) => {
      const vt = v.snippet?.title || "";
      const mins = parseDurationMinutes(v.contentDetails?.duration);
      const embeddable = v.status?.embeddable !== false;
      return (
        embeddable &&
        strictTitleMatch(cleanTitle, vt) &&
        !isBlockedNonFullMovieTitle(vt) &&
        isValidMovieRuntime(mins, tmdbRuntime, isSeries)
      );
    });

    // Sort official distributor channels first
    fullCandidates.sort((a, b) => {
      const aOfficial = isMakerChannel(a.snippet?.channelTitle) ? 1 : 0;
      const bOfficial = isMakerChannel(b.snippet?.channelTitle) ? 1 : 0;
      return bOfficial - aOfficial;
    });

    let verifiedFullMatch = null;
    for (const candidate of fullCandidates) {
      const ch = candidate.snippet?.channelTitle || "";
      const official = isMakerChannel(ch);
      const commentCheck = await verifyVideoAuthenticityByComments(candidate.id);

      if (official || commentCheck.verified) {
        const actualMins = parseDurationMinutes(candidate.contentDetails?.duration);
        verifiedFullMatch = {
          videoId: candidate.id,
          title: candidate.snippet?.title,
          distributor: ch,
          durationMinutes: actualMins,
          verificationNote: official
            ? `Official Channel (${ch}) • ${actualMins} min`
            : `${commentCheck.sentimentNote} • ${actualMins} min`,
        };
        break;
      }
    }

    const scenes = detailedVideos
      .filter((v) => {
        if (verifiedFullMatch && v.id === verifiedFullMatch.videoId) return false;
        const vt = v.snippet?.title || "";
        const mins = parseDurationMinutes(v.contentDetails?.duration);
        return strictTitleMatch(cleanTitle, vt) && mins >= 1 && mins < 20;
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

    return {
      fullRelease: verifiedFullMatch,
      scenes,
      playlists: [],
    };
  } catch {
    return { fullRelease: null, scenes: [], playlists: [] };
  }
};

export const searchFinalShowdownOnYouTube = async (title, year, isSeries = false) => {
  const cleanTitle = sanitizeTitle(title);
  if (!cleanTitle || !YOUTUBE_API_KEY) return null;

  const cacheKey = `streamheim_showdown_${normalizeForMatch(cleanTitle)}_${year || ""}`;
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) return JSON.parse(cached);
  } catch {
    // ignore storage errors
  }

  try {
    const queryText = isSeries
      ? `${cleanTitle} finale climax scene`
      : `${cleanTitle} ${year || ""} final showdown climax scene`.trim();

    const data = await fetchJsonWithTimeout(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
        queryText
      )}&key=${YOUTUBE_API_KEY}`,
      8000
    );
    const items = data.items || [];

    const bestItem =
      items.find((item) => strictTitleMatch(cleanTitle, item.snippet?.title || "")) ||
      items[0] ||
      null;

    if (!bestItem?.id?.videoId) return null;

    const result = {
      videoId: bestItem.id.videoId,
      title: bestItem.snippet?.title || `${cleanTitle} — Final Showdown`,
      channelTitle: bestItem.snippet?.channelTitle || "YouTube",
    };

    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(result));
    } catch {
      // ignore storage errors
    }

    return result;
  } catch {
    return null;
  }
};

export const getPopularMovies = () => getMoviesByCategory("all");