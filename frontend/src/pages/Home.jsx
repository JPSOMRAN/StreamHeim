import MovieCard from "../Components/MovieCard";
import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { searchMovies, getMoviesByCategory, detectMediaType } from "../services/api";
import { useMovieContext } from "../context/MovieContext";
import "../css/Home.css";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "free_movies", label: "Free Movies" },
  { id: "indian", label: "Indian" },
  { id: "hollywood", label: "Hollywood" },
  { id: "asian", label: "Asian" },
  { id: "european", label: "European" },
  { id: "web_series", label: "Web Series" },
  { id: "popular", label: "Popular" },
  { id: "trending", label: "Trending" },
  { id: "jiohotstar", label: "JioHotstar" },
  { id: "prime", label: "Prime Video" },
  { id: "netflix", label: "Netflix" },
  { id: "zee5", label: "ZEE5" },
  { id: "sonyliv", label: "SonyLIV" },
  { id: "mxplayer", label: "MX Player" },
];

const REGIONAL_IDS = new Set(["indian", "hollywood", "asian", "european"]);

function Home() {
  const navigate = useNavigate();
  const { watchHistory, removeFromWatchHistory } = useMovieContext();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [retryTick, setRetryTick] = useState(0);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const triggerRetry = useCallback(() => {
    setRetryTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const onResetHome = () => {
      setSearchQuery("");
      setActiveCategory("all");
      setMoreOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("streamheim:reset-home", onResetHome);
    return () => window.removeEventListener("streamheim:reset-home", onResetHome);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) return;

    let cancelled = false;

    const loadCategoryMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        const results = await getMoviesByCategory(activeCategory);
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
  }, [activeCategory, searchQuery, retryTick]);

  useEffect(() => {
    if (!searchQuery.trim()) return;

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const searchResults = await searchMovies(searchQuery, activeCategory);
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
  }, [searchQuery, activeCategory, retryTick]);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const searchResults = await searchMovies(searchQuery, activeCategory);
      setMovies(Array.isArray(searchResults) ? searchResults : []);
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to search titles...");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    setMoreOpen(false);
    if (!REGIONAL_IDS.has(catId)) {
      setSearchQuery("");
    }
  };

  const openDetailPage = (item, fallbackType) => {
    const resolvedType = detectMediaType(item, fallbackType);
    navigate(`/title/${resolvedType}/${item.id}`, {
      state: { item: { ...item, media_type: resolvedType } },
    });
  };

  // Phone: 3 primary pills + "More"; Tablet/Desktop: 5 primary pills + "More" (always 1 row)
  const visibleCount = isMobile ? 3 : 5;
  const primaryCategories = CATEGORIES.slice(0, visibleCount);
  const moreCategories = CATEGORIES.slice(visibleCount);
  const activeInMore = moreCategories.find((c) => c.id === activeCategory);

  const activeLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label;
  const isRegional = REGIONAL_IDS.has(activeCategory);
  const trimmedQuery = searchQuery.trim();
  const safeHistory = Array.isArray(watchHistory) ? watchHistory : [];

  return (
    <div
      className="home"
      style={{ maxWidth: "100vw", overflowX: "hidden", boxSizing: "border-box" }}
    >
      <form onSubmit={handleSearch} className="search-form gloss-panel">
        <input
          type="text"
          placeholder={
            isRegional
              ? `Search ${activeLabel} movies...`
              : "Search movies & web series..."
          }
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {/* Row 1: Single Filter Row with 3 primary filters + "More" on phone */}
      <div style={{ position: "relative", maxWidth: "100%" }}>
        <div
          className="category-tabs"
          style={{
            display: "flex",
            flexWrap: "nowrap",
            alignItems: "center",
            gap: "8px",
            overflowX: "auto",
            scrollbarWidth: "none",
            maxWidth: "100%",
          }}
        >
          {primaryCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              style={{ flex: "0 0 auto", whiteSpace: "nowrap" }}
              className={`category-pill ${
                activeCategory === cat.id &&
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
            style={{ flex: "0 0 auto", whiteSpace: "nowrap" }}
            className={`category-pill ${activeInMore ? "active" : ""}`}
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
          >
            {activeInMore ? `${activeInMore.label} ▾` : `More ${moreOpen ? "▴" : "▾"}`}
          </button>
        </div>

        {moreOpen && (
          <div
            className="gloss-panel"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              marginTop: "8px",
              padding: "10px",
              borderRadius: "14px",
              maxWidth: "100%",
              boxSizing: "border-box",
            }}
          >
            {moreCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`category-pill ${
                  activeCategory === cat.id ? "active" : ""
                }`}
                onClick={() => handleSelectCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Row 2: Strictly 1 Row of Watch History (2 cards side-by-side, "..." truncation, "−" remove) */}
      {safeHistory.length > 0 && !trimmedQuery && (
        <section
          className="history-section gloss-panel"
          style={{ maxWidth: "100%", overflow: "hidden", boxSizing: "border-box" }}
        >
          <div className="section-heading-row">
            <h2>Watch History</h2>
            <span>{safeHistory.length} watched</span>
          </div>
          <div
            className="history-strip"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "10px",
              width: "100%",
              maxWidth: "100%",
            }}
          >
            {safeHistory.slice(0, 2).map((entry) => (
              <div
                key={`${entry.media_type}-${entry.id}`}
                className="history-rect-card"
                onClick={() => openDetailPage(entry, entry.media_type)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  minWidth: 0,
                  overflow: "hidden",
                  position: "relative",
                  paddingRight: "32px",
                }}
              >
                <img
                  src={
                    entry.poster_path
                      ? `https://image.tmdb.org/t/p/w342${entry.poster_path}`
                      : entry.custom_poster_url ||
                        "https://via.placeholder.com/300x180?text=StreamHeim"
                  }
                  alt={entry.title}
                  style={{ flex: "0 0 auto" }}
                />
                <div
                  className="history-rect-info"
                  style={{ minWidth: 0, flex: 1, overflow: "hidden" }}
                >
                  <strong
                    title={entry.title}
                    style={{
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {entry.title}
                  </strong>
                  <span
                    style={{
                      display: "block",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {entry.media_type === "tv" ? "Series" : "Movie"}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label={`Remove ${entry.title} from watch history`}
                  title="Remove from Watch History"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFromWatchHistory(entry.id, entry.media_type);
                  }}
                  style={{
                    position: "absolute",
                    right: "6px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "22px",
                    height: "22px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    background: "rgba(220, 38, 38, 0.88)",
                    color: "#fff",
                    fontSize: "15px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    padding: 0,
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
              activeCategory === "web_series" ? "tv" : "movie"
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

export default Home;