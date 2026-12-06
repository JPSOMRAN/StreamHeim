import MovieCard from "../Components/MovieCard";
import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  searchMovies,
  getMoviesByCategory,
  detectMediaType,
} from "../services/api";
import { useMovieContext } from "../context/MovieContext";
import "../css/Home.css";

const LIBRARY_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "free_movies", label: "Free Movies" },
  { id: "indian", label: "Indian" },
  { id: "scifi", label: "Sci-Fi" },
  { id: "fantasy", label: "Fantasy" },
  { id: "adventure", label: "Adventure" },
  { id: "thriller", label: "Thriller" },
  { id: "action", label: "Action" },
  { id: "comedy", label: "Comedy" },
  { id: "drama", label: "Drama" },
  { id: "horror", label: "Horror" },
  { id: "animation", label: "Animation" },
  { id: "mystery", label: "Mystery" },
  { id: "romance", label: "Romance" },
  { id: "crime", label: "Crime" },
  { id: "documentary", label: "Documentary" },
  { id: "web_series", label: "Web Series" },
  { id: "trending", label: "Trending" },
];

const REGIONAL_IDS = new Set(["indian"]);

function Libraries() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { watchHistory, removeFromWatchHistory } = useMovieContext();

  const selectedCategory = searchParams.get("category") || "all";
  const urlQuery = searchParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [retryTick, setRetryTick] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const triggerRetry = useCallback(() => {
    setRetryTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const onResetHome = () => {
      setSearchQuery("");
      setSearchParams({});
      setMoreOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("streamheim:reset-home", onResetHome);
    return () => window.removeEventListener("streamheim:reset-home", onResetHome);
  }, [setSearchParams]);

  useEffect(() => {
    if (searchQuery.trim()) return;

    let cancelled = false;

    const loadCategoryMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await getMoviesByCategory(selectedCategory);
        if (cancelled) return;
        setMovies(Array.isArray(results) ? results : []);
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        setError(
          err?.message ||
            "Failed to load titles. Check your network or API configuration."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadCategoryMovies();

    return () => {
      cancelled = true;
    };
  }, [selectedCategory, searchQuery, retryTick]);

  useEffect(() => {
    if (!searchQuery.trim()) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const searchResults = await searchMovies(searchQuery, selectedCategory);
        if (cancelled) return;
        setMovies(Array.isArray(searchResults) ? searchResults : []);
      } catch (err) {
        if (cancelled) return;
        console.error(err);
        setError(err?.message || "Failed to search titles...");
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }, 400);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, selectedCategory, retryTick]);

  const handleSearch = async (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      setSearchParams(
        selectedCategory === "all" ? {} : { category: selectedCategory }
      );
      return;
    }

    const nextParams = {};
    if (selectedCategory !== "all") nextParams.category = selectedCategory;
    nextParams.q = trimmed;
    setSearchParams(nextParams);

    setLoading(true);
    setError(null);
    try {
      const searchResults = await searchMovies(trimmed, selectedCategory);
      setMovies(Array.isArray(searchResults) ? searchResults : []);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to search titles...");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCategory = (catId) => {
    const nextParams = catId === "all" ? {} : { category: catId };
    if (REGIONAL_IDS.has(catId) && searchQuery.trim()) {
      nextParams.q = searchQuery.trim();
    } else if (!REGIONAL_IDS.has(catId)) {
      setSearchQuery("");
    }
    setSearchParams(nextParams);
    setMoreOpen(false);
  };

  const openDetailPage = (item, fallbackType) => {
    const resolvedType = detectMediaType(item, fallbackType);
    navigate(`/title/${resolvedType}/${item.id}`, {
      state: { item: { ...item, media_type: resolvedType } },
    });
  };

  const visibleCount =
    viewportWidth <= 640 ? 3 : viewportWidth <= 1024 ? 5 : 7;
  const primaryCategories = LIBRARY_CATEGORIES.slice(0, visibleCount);
  const moreCategories = LIBRARY_CATEGORIES.slice(visibleCount);
  const activeInMore = moreCategories.find((c) => c.id === selectedCategory);

  const activeLabel = LIBRARY_CATEGORIES.find(
    (c) => c.id === selectedCategory
  )?.label;
  const isRegional = REGIONAL_IDS.has(selectedCategory);
  const trimmedQuery = searchQuery.trim();
  const safeHistory = Array.isArray(watchHistory) ? watchHistory : [];

  return (
    <div className="home">
      <form onSubmit={handleSearch} className="search-form gloss-panel">
        <input
          type="text"
          placeholder={
            isRegional
              ? `Search ${activeLabel} movies & series...`
              : "Search movies, series, shows..."
          }
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      <div className="section-heading-row">
        <h2>Libraries</h2>
        <span>{activeLabel || "All"}</span>
      </div>

      <div className="filter-bar-wrapper">
        <div className="category-tabs">
          {primaryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-pill ${
                selectedCategory === cat.id &&
                (!trimmedQuery || REGIONAL_IDS.has(cat.id))
                  ? "active"
                  : ""
              }`}
              onClick={() => handleSelectCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}

          <button
            type="button"
            className={`category-pill ${activeInMore ? "active" : ""}`}
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
          >
            {activeInMore
              ? `${activeInMore.label} ▾`
              : `More ${moreOpen ? "▴" : "▾"}`}
          </button>
        </div>

        {moreOpen && (
          <div className="more-categories-drawer gloss-panel">
            {moreCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill ${
                  selectedCategory === cat.id ? "active" : ""
                }`}
                onClick={() => handleSelectCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {safeHistory.length > 0 && !trimmedQuery && (
        <section className="history-section gloss-panel">
          <div className="section-heading-row">
            <h2>Watch History</h2>
            <span>{safeHistory.length} watched</span>
          </div>
          <div className="history-strip">
            {safeHistory.slice(0, 2).map((entry) => (
              <div
                key={`${entry.media_type}-${entry.id}`}
                className="history-rect-card"
                onClick={() => openDetailPage(entry, entry.media_type)}
              >
                <img
                  src={
                    entry.poster_path
                      ? `https://image.tmdb.org/t/p/w342${entry.poster_path}`
                      : entry.custom_poster_url ||
                        "https://via.placeholder.com/300x180?text=StreamHeim"
                  }
                  alt={entry.title}
                />
                <div className="history-rect-info">
                  <strong title={entry.title}>{entry.title}</strong>
                  <span>{entry.media_type === "tv" ? "Series" : "Movie"}</span>
                </div>
                <button
                  type="button"
                  className="history-remove-btn"
                  aria-label={`Remove ${entry.title} from watch history`}
                  title="Remove from Watch History"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWatchHistory(entry.id, entry.media_type);
                  }}
                >
                  −
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button type="button" onClick={triggerRetry}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading...</div>
      ) : movies.length === 0 ? (
        <div className="loading">
          {trimmedQuery
            ? `No ${isRegional ? `${activeLabel} ` : ""}titles found for "${trimmedQuery}".`
            : `No titles available right now under ${activeLabel || "this filter"}.`}
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map((item) => {
            const resolvedType = detectMediaType(
              item,
              selectedCategory === "web_series" ? "tv" : "movie"
            );
            return (
              <MovieCard
                movie={{ ...item, media_type: resolvedType }}
                key={`${resolvedType}-${item.id}-${item.youtube_video_id || ""}`}
                onSelect={() => openDetailPage(item, resolvedType)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}


export default Libraries;