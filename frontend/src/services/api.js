const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.tmdb.org/3";
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

export const GENRE_IDS = {
  scifi: 878,
  fantasy: 14,
  adventure: 12,
  thriller: 53,
  action: 28,
  comedy: 35,
  drama: 18,
  horror: 27,
  animation: 16,
  mystery: 9648,
  romance: 10749,
  crime: 80,
  documentary: 99,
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
  "not original",
];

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

function cleanYouTubeMovieTitle(raw = "") {
  return String(raw)
    .split("|")[0]
    .replace(/\(?\s*full\s*movie\s*\)?/gi, "")
    .replace(/\(?\s*hindi\s*dubbed\s*\)?/gi, "")
    .replace(/\(?\s*(4k|hd|1080p|720p)\s*\)?/gi, "")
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

export function isValidMovieRuntime(actualMinutes, tmdbRuntime = null, isSeries = false) {
  if (!actualMinutes || Number.isNaN(actualMinutes)) return false;

  if (isSeries) {
    if (actualMinutes < 18) return false;
    if (tmdbRuntime && tmdbRuntime > 0) {
      return Math.abs(actualMinutes - tmdbRuntime) <= 25;
    }
    return actualMinutes <= 120;
  }

  if (actualMinutes < 50) return false;

  if (tmdbRuntime && Number(tmdbRuntime) > 0) {
    return Math.abs(actualMinutes - Number(tmdbRuntime)) <= 35;
  }

  return actualMinutes >= 65 && actualMinutes <= 240;
}

async function verifyVideoAuthenticityByComments(videoId) {
  if (!YOUTUBE_API_KEY || !videoId) return { verified: false, sentimentNote: "" };

  try {
    const data = await fetchJsonWithTimeout(
      `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&maxResults=15&order=relevance&videoId=${videoId}&key=${YOUTUBE_API_KEY}`,
      5000
    );
    const items = data?.items || [];
    if (items.length === 0) {
      return { verified: true, sentimentNote: "" };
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

    if (negativeFlags >= 1) {
      return {
        verified: false,
        sentimentNote: "Rejected: viewer comments flagged fake/wrong movie",
      };
    }

    return {
      verified: true,
      sentimentNote: `Verified (${items.length} comments checked)`,
    };
  } catch {
    return { verified: true, sentimentNote: "" };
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

async function fetchOfficialYouTubeFreeMovies() {
  if (!YOUTUBE_API_KEY) return [];

  const queries = [
    "Shemaroo full movie",
    "Goldmines full hindi dubbed movie",
    "Rajshri full movie",
  ];

  const searchResponses = await Promise.all(
    queries.map((q) =>
      fetchJsonWithTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoEmbeddable=true&videoDuration=long&maxResults=8&q=${encodeURIComponent(
          q
        )}&key=${YOUTUBE_API_KEY}`,
        8000
      ).catch(() => ({ items: [] }))
    )
  );

  const rawItems = searchResponses.flatMap((res) => res?.items || []);
  const uniqueByVideoId = Array.from(
    new Map(
      rawItems
        .filter((item) => item?.id?.videoId)
        .map((item) => [item.id.videoId, item])
    ).values()
  );

  const officialItems = uniqueByVideoId.filter((item) => {
    const channel = (item.snippet?.channelTitle || "").toLowerCase();
    const vidTitle = item.snippet?.title || "";
    const isOfficial = OFFICIAL_DISTRIBUTOR_KEYWORDS.some((kw) =>
      channel.includes(kw)
    );
    return isOfficial && !isBlockedNonFullMovieTitle(vidTitle);
  });

  const videoIds = officialItems.map((i) => i.id.videoId).slice(0, 18);
  if (videoIds.length === 0) return [];

  const detailsData = await fetchJsonWithTimeout(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,status&id=${videoIds.join(
      ","
    )}&key=${YOUTUBE_API_KEY}`,
    8000
  ).catch(() => ({ items: [] }));

  const validVideos = (detailsData?.items || []).filter((v) => {
    const mins = parseDurationMinutes(v.contentDetails?.duration);
    return v.status?.embeddable !== false && mins >= 65 && mins <= 240;
  });

  const enriched = await Promise.all(
    validVideos.map(async (v) => {
      const rawVidTitle = v.snippet?.title || "Full Movie";
      const cleanName = cleanYouTubeMovieTitle(rawVidTitle) || rawVidTitle;
      const ytThumb =
        v.snippet?.thumbnails?.maxres?.url ||
        v.snippet?.thumbnails?.high?.url ||
        v.snippet?.thumbnails?.medium?.url ||
        `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`;

      let matchedTmdb = null;
      if (API_KEY && cleanName.length >= 2) {
        try {
          const tmdbRes = await fetchJsonWithTimeout(
            `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
              cleanName
            )}`,
            5000
          );
          matchedTmdb =
            (tmdbRes?.results || []).find(
              (r) =>
                Boolean(r.poster_path) && strictTitleMatch(r.title, cleanName)
            ) || null;
        } catch {
          matchedTmdb = null;
        }
      }

      if (matchedTmdb) {
        return normalizeItem(
          {
            ...matchedTmdb,
            custom_poster_url: ytThumb,
            is_free_movie: true,
            youtube_video_id: v.id,
            youtube_distributor: v.snippet?.channelTitle || "YouTube Official",
          },
          "movie"
        );
      }

      const pubYear = (v.snippet?.publishedAt || "2024").slice(0, 4);
      return {
        id: `yt-${v.id}`,
        media_type: "movie",
        title: cleanName,
        original_title: rawVidTitle,
        overview:
          v.snippet?.description ||
          `Official full movie stream via ${v.snippet?.channelTitle || "YouTube"}.`,
        release_date: `${pubYear}-01-01`,
        vote_average: 7.5,
        vote_count: 500,
        poster_path: null,
        custom_poster_url: ytThumb,
        is_free_movie: true,
        youtube_video_id: v.id,
        youtube_distributor: v.snippet?.channelTitle || "YouTube Official",
        ott_providers: [],
        watch_link: `https://www.youtube.com/watch?v=${v.id}`,
      };
    })
  );

  return enriched.filter(Boolean);
}

export const getGuaranteedFreeMovies = async () => {
  const cacheKey = "streamheim_verified_pd_v4";
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }

  const [ytOfficialMovies, publicDomainMovies] = await Promise.all([
    fetchOfficialYouTubeFreeMovies().catch(() => []),
    Promise.all(
      VERIFIED_FREE_MOVIES.map(async (entry, idx) => {
        const archivePoster = `https://archive.org/services/img/${entry.archiveId}`;
        let matchedTmdb = null;
        if (API_KEY) {
          try {
            const data = await fetchJsonWithTimeout(
              `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
                entry.title
              )}&year=${entry.year}`,
              5000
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
              custom_poster_url: archivePoster,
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
          custom_poster_url: archivePoster,
          is_free_movie: true,
          archive_identifier: entry.archiveId,
          youtube_distributor: entry.distributor,
          ott_providers: [],
          watch_link: `https://archive.org/details/${entry.archiveId}`,
        };
      })
    ),
  ]);

  const combined = [...ytOfficialMovies, ...publicDomainMovies.filter(Boolean)];
  const cleanList = Array.from(
    new Map(
      combined.map((item) => [`${item.id}-${item.youtube_video_id || ""}`, item])
    ).values()
  );

  if (cleanList.length > 0) {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(cleanList));
    } catch {
      // ignore storage errors
    }
  }
  return cleanList;
};

export const getMoviesByCategory = async (category = "all") => {
  if (category === "free_movies" || category === "public_domain" || category === "free") {
    return getGuaranteedFreeMovies();
  }

  assertTmdbKey();

  if (GENRE_IDS[category]) {
    const genreId = GENRE_IDS[category];
    const items = await fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc&page=${p}`,
      6
    );
    const normalized = items
      .filter((m) => Boolean(m.poster_path))
      .map((m) => normalizeItem(m, "movie"))
      .filter(Boolean);
    return Array.from(new Map(normalized.map((m) => [m.id, m])).values());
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
  const genreId = GENRE_IDS[category];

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
  } else if (genreId) {
    urls.push(
      `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc&page=1`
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

    if (genreId && Array.isArray(item.genre_ids) && item.genre_ids.length > 0) {
      if (!item.genre_ids.includes(genreId)) return false;
    }

    if (!langs) return true;
    return langs.includes(item.original_language);
  });

  return matched.sort((a, b) => {
    const aHasPoster = a.poster_path || a.custom_poster_url ? 1 : 0;
    const bHasPoster = b.poster_path || b.custom_poster_url ? 1 : 0;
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
      custom_poster_url: `https://archive.org/services/img/${archiveId}`,
      is_free_movie: true,
      archive_identifier: archiveId,
      youtube_distributor: "Internet Archive (Public Domain)",
      ott_providers: [],
      watch_link: `https://archive.org/details/${archiveId}`,
    };
  }

  if (strId.startsWith("yt-")) {
    const videoId = strId.replace(/^yt-/, "");
    return {
      id,
      media_type: "movie",
      title: "Official Free Movie",
      overview: "Official full-length movie stream via YouTube distributor.",
      release_date: "",
      vote_average: 7.5,
      vote_count: 500,
      custom_poster_url: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      is_free_movie: true,
      youtube_video_id: videoId,
      youtube_distributor: "YouTube Official Distributor",
      ott_providers: [],
      watch_link: `https://www.youtube.com/watch?v=${videoId}`,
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

  const numericYear = Number(year);
  if (!numericYear || numericYear >= new Date().getFullYear()) {
    return null;
  }

  try {
    const cleanTitle = sanitizeTitle(title);
    if (!cleanTitle) return null;

    const query = encodeURIComponent(
      `title:("${cleanTitle}") AND year:(${numericYear}) AND mediatype:(movies) AND format:(MPEG4)`
    );
    const searchData = await fetchJsonWithTimeout(
      `https://archive.org/advancedsearch.php?q=${query}&fl[]=identifier,title,year&sort[]=downloads+desc&rows=6&output=json`,
      8000
    );
    const docs = searchData?.response?.docs || [];
    const matchingDocs = docs.filter((d) =>
      strictTitleMatch(cleanTitle, d.title || "")
    );

    for (const doc of matchingDocs) {
      if (!doc?.identifier) continue;
      const stream = await getArchiveMp4ByIdentifier(doc.identifier, tmdbRuntime);
      if (stream) return stream;
    }

    return null;
  } catch {
    return null;
  }
};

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

    const officialCandidates = detailedVideos.filter((v) => {
      const ch = v.snippet?.channelTitle || "";
      const vt = v.snippet?.title || "";
      const mins = parseDurationMinutes(v.contentDetails?.duration);
      const embeddable = v.status?.embeddable !== false;
      return (
        embeddable &&
        isMakerChannel(ch) &&
        strictTitleMatch(cleanTitle, vt) &&
        !isBlockedNonFullMovieTitle(vt) &&
        isValidMovieRuntime(mins, tmdbRuntime, isSeries)
      );
    });

    let verifiedFullMatch = null;
    for (const candidate of officialCandidates) {
      const commentCheck = await verifyVideoAuthenticityByComments(candidate.id);
      if (commentCheck.verified) {
        const actualMins = parseDurationMinutes(candidate.contentDetails?.duration);
        verifiedFullMatch = {
          videoId: candidate.id,
          title: candidate.snippet?.title,
          distributor: candidate.snippet?.channelTitle,
          durationMinutes: actualMins,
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

export const getOttBestPerformers = async () => {
  assertTmdbKey();
  const [nowOtt, popularOtt, recentHits] = await Promise.all([
    fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=flatrate|free|ads&sort_by=popularity.desc&page=${p}`,
      3
    ),
    fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=flatrate&sort_by=vote_average.desc&vote_count.gte=300&page=${p}`,
      2
    ),
    fetchPages(
      (p) =>
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&watch_region=IN&with_watch_monetization_types=flatrate&primary_release_date.gte=2021-01-01&primary_release_date.lte=2026-12-31&sort_by=popularity.desc&page=${p}`,
      2
    ),
  ]);

  const combined = [...nowOtt, ...popularOtt, ...recentHits]
    .filter((m) => Boolean(m.poster_path))
    .map((m) => normalizeItem(m, "movie"))
    .filter(Boolean);

  return Array.from(new Map(combined.map((m) => [m.id, m])).values());
};

export const getInTheatresAndUpcoming = async () => {
  assertTmdbKey();
  const [nowPlaying, upcoming] = await Promise.all([
    fetchJsonWithTimeout(
      `${BASE_URL}/movie/now_playing?api_key=${API_KEY}&region=IN&page=1`,
      8000
    ).catch(() => ({ results: [] })),
    fetchJsonWithTimeout(
      `${BASE_URL}/movie/upcoming?api_key=${API_KEY}&region=IN&page=1`,
      8000
    ).catch(() => ({ results: [] })),
  ]);

  const merged = [
    ...(nowPlaying?.results || []).map((item) => ({
      ...item,
      release_status: "In Theatres",
    })),
    ...(upcoming?.results || []).map((item) => ({
      ...item,
      release_status: "Upcoming",
    })),
  ]
    .filter((m) => Boolean(m.poster_path))
    .map((m) => normalizeItem(m, "movie"))
    .filter(Boolean);

  return Array.from(new Map(merged.map((m) => [m.id, m])).values());
};

export const getPopularMovies = () => getMoviesByCategory("all");