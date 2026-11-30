const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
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

const INDIAN_LANGUAGES = "hi|te|ta|ml|kn|bn|mr|pa|or|gu";

const REGION_COUNTRIES = {
<<<<<<< HEAD
  asian:
    "IN|KR|JP|CN|HK|TW|TR|AE|SA|IR|LB|JO|KW|QA|PK|BD|LK|TH|ID|PH|VN|MY|SG",
  western: "US|CA|GB|FR|DE|IT|ES|SE|DK|NO|NL|PL|IE|BE|CH|AT|PT",
  hollywood: "US|CA",
=======
  indian: "IN",
  hollywood: "US|CA",
  asian:
    "IN|KR|JP|CN|HK|TW|TR|AE|SA|IR|LB|JO|KW|QA|PK|BD|LK|TH|ID|PH|VN|MY|SG",
  european: "GB|FR|DE|IT|ES|SE|DK|NO|NL|PL|IE|BE|CH|AT|PT",
  western: "US|CA|GB|FR|DE|IT|ES|SE|DK|NO|NL|PL|IE|BE|CH|AT|PT",
>>>>>>> b9c449e (Chosen One)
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

<<<<<<< HEAD
=======
async function fetchPages(urlBuilder, maxPages = 6) {
  const pages = Array.from({ length: maxPages }, (_, idx) => idx + 1);
  const results = await Promise.all(
    pages.map((page) =>
      fetch(urlBuilder(page))
        .then((r) => (r.ok ? r.json() : { results: [] }))
        .catch(() => ({ results: [] }))
    )
  );
  return results.flatMap((d) => d?.results || []);
}

>>>>>>> b9c449e (Chosen One)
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

<<<<<<< HEAD
  // Extract regional OTT providers (India first, fallback to US, plus JustWatch link)
=======
>>>>>>> b9c449e (Chosen One)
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

export const getFreeYouTubeMoviesByRegion = async (regionKey = "yt_all") => {
  try {
    if (!YOUTUBE_API_KEY) return [];

    const queries =
      VERIFIED_CHANNEL_QUERIES[regionKey] || VERIFIED_CHANNEL_QUERIES.yt_all;

    const searchResponses = await Promise.all(
      queries.map((q) =>
        fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&videoDuration=long&maxResults=12&q=${encodeURIComponent(
            q
          )}&key=${YOUTUBE_API_KEY}`
        )
          .then((r) => (r.ok ? r.json() : { items: [] }))
          .catch(() => ({ items: [] }))
      )
    );

    const rawVideos = searchResponses.flatMap((d) => d?.items || []);
    const uniqueByVideoId = Array.from(
      new Map(
        rawVideos.filter((v) => v?.id?.videoId).map((v) => [v.id.videoId, v])
      ).values()
    );

    if (uniqueByVideoId.length === 0) return [];

    const verifiedVideos = [];
    for (let i = 0; i < uniqueByVideoId.length; i += 50) {
      const batch = uniqueByVideoId.slice(i, i + 50);
      const ids = batch.map((v) => v.id.videoId).join(",");
      const detailsRes = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,status&id=${ids}&key=${YOUTUBE_API_KEY}`
      );
      if (!detailsRes.ok) continue;
      const detailsData = await detailsRes.json();

      for (const vid of detailsData.items || []) {
        const vt = vid.snippet?.title || "";
        const ch = vid.snippet?.channelTitle || "";
        const mins = parseDurationMinutes(vid.contentDetails?.duration);
        const embeddable = vid.status?.embeddable !== false;
        const isOfficial = isOfficialDistributorChannel(ch);
        const hasFullLabel = vt.toLowerCase().includes("full movie");

        if (
          embeddable &&
          mins >= 65 &&
          !isBlockedNonFullMovieTitle(vt) &&
          (isOfficial || hasFullLabel)
        ) {
          verifiedVideos.push(vid);
        }
      }
    }

    const concurrency = 10;
    const finalItems = [];
    let cursor = 0;

    async function worker() {
      while (cursor < verifiedVideos.length) {
        const vid = verifiedVideos[cursor++];
        const rawYtTitle = vid.snippet?.title || "";
        const channelTitle = vid.snippet?.channelTitle || "YouTube";
        const extractedTitle = extractCleanMovieName(rawYtTitle);
        const yearMatch = rawYtTitle.match(/\b(19\d{2}|20\d{2})\b/);
        const yearHint = yearMatch ? yearMatch[1] : "";

        let matchedTmdb = null;

        if (extractedTitle.length >= 2) {
          try {
            const tmdbRes = await fetch(
              `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
                extractedTitle
              )}${yearHint ? `&year=${yearHint}` : ""}`
            );
            const tmdbData = tmdbRes.ok ? await tmdbRes.json() : { results: [] };
            matchedTmdb =
              (tmdbData?.results || []).find(
                (r) =>
                  strictTitleMatch(r.title, rawYtTitle) ||
                  strictTitleMatch(r.original_title, rawYtTitle)
              ) || null;
          } catch {
            matchedTmdb = null;
          }
        }

        if (matchedTmdb) {
          const normalized = normalizeItem(
            {
              ...matchedTmdb,
              is_free_movie: true,
              youtube_video_id: vid.id,
              youtube_distributor: channelTitle,
              youtube_title: rawYtTitle,
            },
            "movie"
          );
          if (normalized) finalItems.push(normalized);
        } else {
          const thumb =
            vid.snippet?.thumbnails?.maxres?.url ||
            vid.snippet?.thumbnails?.high?.url ||
            vid.snippet?.thumbnails?.medium?.url ||
            "";
          finalItems.push({
            id: `yt-${vid.id}`,
            media_type: "movie",
            title: extractedTitle || rawYtTitle,
            original_title: rawYtTitle,
            overview:
              vid.snippet?.description ||
              `Official full-length movie streaming free on YouTube via ${channelTitle}.`,
            release_date: yearHint ? `${yearHint}-01-01` : "",
            vote_average: 7.2,
            vote_count: 100,
            poster_path: null,
            custom_poster_url: thumb,
            backdrop_path: null,
            is_free_movie: true,
            youtube_video_id: vid.id,
            youtube_distributor: channelTitle,
            youtube_title: rawYtTitle,
            ott_providers: [],
            watch_link: `https://www.youtube.com/watch?v=${vid.id}`,
          });
        }
      }
    }

    await Promise.all(Array.from({ length: concurrency }, worker));

    return Array.from(
      new Map(finalItems.map((m) => [m.youtube_video_id || m.id, m])).values()
    );
  } catch {
    return [];
  }
};

/**
 * Fetches Free & Ad-Supported movies across Indian, Hollywood, Asian, and European regions
 * (with real TMDB posters + verified YouTube full movies).
 */
export const getGuaranteedFreeMovies = async () => {
  const [indianFree, hollywoodFree, asianFree, europeanFree, ytFree] =
    await Promise.all([
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=free|ads&with_origin_country=IN&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=US&with_watch_monetization_types=free|ads&with_origin_country=${REGION_COUNTRIES.hollywood}&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=free|ads&with_origin_country=${REGION_COUNTRIES.asian}&sort_by=popularity.desc&page=${p}`,
        2
      ),
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=US&with_watch_monetization_types=free|ads&with_origin_country=${REGION_COUNTRIES.european}&sort_by=popularity.desc&page=${p}`,
        2
      ),
      getFreeYouTubeMoviesByRegion("yt_all"),
    ]);

  const tmdbNormalized = [
    ...indianFree,
    ...hollywoodFree,
    ...asianFree,
    ...europeanFree,
  ]
    .filter((m) => Boolean(m.poster_path))
    .map((m) => normalizeItem({ ...m, is_free_movie: true }, "movie"))
    .filter(Boolean);

  const merged = [...ytFree, ...tmdbNormalized];
  return Array.from(new Map(merged.map((m) => [m.id, m])).values()).sort(
    (a, b) => (b.popularity || 0) - (a.popularity || 0)
  );
};

export const getMoviesByCategory = async (category = "all") => {
<<<<<<< HEAD
=======
  if (category === "free_movies" || category === "public_domain") {
    return getGuaranteedFreeMovies();
  }

>>>>>>> b9c449e (Chosen One)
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
<<<<<<< HEAD
      ...(globalPop.results || []).slice(0, 6),
      ...(asianPop.results || []).slice(0, 5),
      ...(westernPop.results || []).slice(0, 4),
      ...(latinoPop.results || []).slice(0, 3),
      ...(africanPop.results || []).slice(0, 3),
    ]
=======
      ...indianPop,
      ...hollywoodPop,
      ...asianPop,
      ...europeanPop,
    ]
      .filter((m) => Boolean(m.poster_path))
>>>>>>> b9c449e (Chosen One)
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);

    const unique = Array.from(new Map(combined.map((m) => [m.id, m])).values());
    return unique.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
  }

  if (category === "web_series") {
<<<<<<< HEAD
    const [inTvRes, trendingTvRes] = await Promise.all([
      fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&watch_region=IN&sort_by=popularity.desc&page=1`).then((r) => r.json()),
      fetch(`${BASE_URL}/trending/tv/week?api_key=${API_KEY}`).then((r) => r.json()),
    ]);
    const combined = [...(trendingTvRes.results || []), ...(inTvRes.results || [])]
=======
    const [inTv, trendingTv, globalTv] = await Promise.all([
      fetchPages(
        (p) =>
          `${BASE_URL}/discover/tv?api_key=${API_KEY}&watch_region=IN&sort_by=popularity.desc&page=${p}`,
        3
      ),
      fetchPages((p) => `${BASE_URL}/trending/tv/week?api_key=${API_KEY}&page=${p}`, 2),
      fetchPages((p) => `${BASE_URL}/tv/popular?api_key=${API_KEY}&page=${p}`, 2),
    ]);
    const combined = [...trendingTv, ...inTv, ...globalTv]
>>>>>>> b9c449e (Chosen One)
      .map((s) => normalizeItem(s, "tv"))
      .filter(Boolean);
    return Array.from(new Map(combined.map((s) => [s.id, s])).values());
  }

  if (category === "popular") {
<<<<<<< HEAD
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&page=1`);
    const data = await response.json();
    return (data.results || []).map((m) => normalizeItem(m, "movie")).filter(Boolean);
=======
    const items = await fetchPages(
      (p) => `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${p}`,
      6
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
>>>>>>> b9c449e (Chosen One)
  }

  if (category === "indian") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&with_original_language=${INDIAN_LANGUAGES}&sort_by=popularity.desc&page=${p}`,
      6
    );
<<<<<<< HEAD
    const data = await response.json();
    return (data.results || []).map((m) => normalizeItem(m, "movie")).filter(Boolean);
  }

  if (category === "free") {
    const [freeMovies, freeSeries] = await Promise.all([
      fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=free|ads&sort_by=popularity.desc`).then((r) => r.json()),
      fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=free|ads&sort_by=popularity.desc`).then((r) => r.json()),
    ]);
    const merged = [
      ...(freeMovies.results || []).map((m) => normalizeItem(m, "movie")),
      ...(freeSeries.results || []).map((s) => normalizeItem(s, "tv")),
    ].filter(Boolean);
    return merged.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
=======
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "free") {
    return getGuaranteedFreeMovies();
>>>>>>> b9c449e (Chosen One)
  }

  if (category === "hollywood") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.hollywood}&with_original_language=en&sort_by=popularity.desc&page=${p}`,
      6
    );
<<<<<<< HEAD
    const data = await response.json();
    return (data.results || []).map((m) => normalizeItem(m, "movie")).filter(Boolean);
=======
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
>>>>>>> b9c449e (Chosen One)
  }

  if (category === "asian") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.asian}&sort_by=popularity.desc&page=${p}`,
      6
    );
<<<<<<< HEAD
    const data = await response.json();
    return (data.results || []).map((m) => normalizeItem(m, "movie")).filter(Boolean);
  }

  if (category === "trending") {
    const response = await fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`);
    const data = await response.json();
    return (data.results || []).map((m) => normalizeItem(m, "movie")).filter(Boolean);
  }

  if (category === "yet_to_come") {
    const [upcomingIn, upcomingGlobal] = await Promise.all([
      fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&region=IN&page=1`).then((r) => r.json()),
      fetch(`${BASE_URL}/movie/upcoming?api_key=${API_KEY}&page=1`).then((r) => r.json()),
    ]);
    const merged = [...(upcomingIn.results || []), ...(upcomingGlobal.results || [])]
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(merged.map((m) => [m.id, m])).values());
  }

  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  const data = await response.json();
  return (data.results || []).map((m) => normalizeItem(m, "movie")).filter(Boolean);
=======
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "european") {
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=${REGION_COUNTRIES.european}&sort_by=popularity.desc&page=${p}`,
      6
    );
    const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  if (category === "trending") {
    const [weekItems, dayItems] = await Promise.all([
      fetchPages((p) => `${BASE_URL}/trending/movie/week?api_key=${API_KEY}&page=${p}`, 4),
      fetchPages((p) => `${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=${p}`, 3),
    ]);
    const normalized = [...weekItems, ...dayItems]
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
  }

  const items = await fetchPages(
    (p) => `${BASE_URL}/movie/popular?api_key=${API_KEY}&page=${p}`,
    6
  );
  const normalized = items.map((m) => normalizeItem(m, "movie")).filter(Boolean);
  return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
>>>>>>> b9c449e (Chosen One)
};

export const searchMovies = async (query, category = "all") => {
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

  const responses = await Promise.all(urls.map((url) => fetch(url).then((r) => r.json())));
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
<<<<<<< HEAD
=======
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

>>>>>>> b9c449e (Chosen One)
  const cleanType = mediaType === "tv" ? "tv" : "movie";
  const response = await fetch(
    `${BASE_URL}/${cleanType}/${id}?api_key=${API_KEY}&append_to_response=videos,credits,watch/providers`
  );
  const data = await response.json();

<<<<<<< HEAD
  // Fallback: if 'movie' returned 404, retry as 'tv' (and vice versa)
=======
>>>>>>> b9c449e (Chosen One)
  if (data.success === false) {
    const altType = cleanType === "tv" ? "movie" : "tv";
    const altRes = await fetch(
      `${BASE_URL}/${altType}/${id}?api_key=${API_KEY}&append_to_response=videos,credits,watch/providers`
    );
    const altData = await altRes.json();
    return normalizeItem(altData, altType);
  }

  return normalizeItem(data, cleanType);
};

export const getSeasonEpisodes = async (tvId, seasonNumber = 1) => {
  const response = await fetch(
    `${BASE_URL}/tv/${tvId}/season/${seasonNumber}?api_key=${API_KEY}`
  );
  const data = await response.json();
  return data.episodes || [];
};

export const searchTrailerOnYouTube = async (title, year, mediaType = "movie") => {
<<<<<<< HEAD
  try {
    const typeHint = mediaType === "tv" ? "series official trailer" : "official trailer";
    const q = encodeURIComponent(`${title} ${year || ""} ${typeHint}`.trim());
    const searchRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=3&q=${q}&key=${YOUTUBE_API_KEY}`
    );
    const searchData = await searchRes.json();
    const first = searchData.items?.[0];
    return first?.id?.videoId || null;
  } catch {
    return null;
  }
};

export const searchPublicDomainMp4 = async (title, year) => {
=======
>>>>>>> b9c449e (Chosen One)
  try {
    const typeHint = mediaType === "tv" ? "series official trailer" : "official trailer";
    const q = encodeURIComponent(`${title} ${year || ""} ${typeHint}`.trim());
    const searchRes = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=3&q=${q}&key=${YOUTUBE_API_KEY}`
    );
    const searchData = await searchRes.json();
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
    const searchRes = await fetch(
      `https://archive.org/advancedsearch.php?q=${query}&fl[]=identifier,title,year&sort[]=downloads+desc&rows=5&output=json`
    );
    const searchData = await searchRes.json();
    const docs = searchData?.response?.docs || [];
    const matchedDoc = docs.find((d) => strictTitleMatch(cleanTitle, d.title || ""));
    if (!matchedDoc?.identifier) return null;

    const metaRes = await fetch(`https://archive.org/metadata/${matchedDoc.identifier}`);
    const metaData = await metaRes.json();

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
      fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
          `${cleanTitle} ${fullSuffix}`.trim()
        )}&key=${YOUTUBE_API_KEY}`
      ).then((r) => r.json()),
      fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
          `${cleanTitle} ${sceneSuffix}`.trim()
        )}&key=${YOUTUBE_API_KEY}`
      ).then((r) => r.json()),
      fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=playlist&maxResults=4&q=${encodeURIComponent(
          `${cleanTitle} ${year || ""}`.trim()
        )}&key=${YOUTUBE_API_KEY}`
      ).then((r) => r.json()),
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
      const detailsRes = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,status&id=${candidateVideoIds.join(
          ","
        )}&key=${YOUTUBE_API_KEY}`
      );
      const detailsData = await detailsRes.json();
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

    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&maxResults=6&q=${encodeURIComponent(
        queryText
      )}&key=${YOUTUBE_API_KEY}`
    );
    const data = await res.json();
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