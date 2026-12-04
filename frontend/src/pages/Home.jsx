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
];

const REGIONAL_IDS = new Set(["indian", "hollywood", "asian", "european"]);

function Home() {
  const navigate = useNavigate();
  const { watchHistory } = useMovieContext();

  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [retryTick, setRetryTick] = useState(0);

  const triggerRetry = useCallback(() => {
    setRetryTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const onResetHome = () => {
      setSearchQuery("");
      setActiveCategory("all");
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

  const openDetailPage = (item, fallbackType) => {
    const resolvedType = detectMediaType(item, fallbackType);
    navigate(`/title/${resolvedType}/${item.id}`, {
      state: { item: { ...item, media_type: resolvedType } },
    });
  };

  const activeLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label;
  const isRegional = REGIONAL_IDS.has(activeCategory);
  const trimmedQuery = searchQuery.trim();
  const safeHistory = Array.isArray(watchHistory) ? watchHistory : [];

  return (
    <div className="home">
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

      <div className="category-tabs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            className={`category-pill ${
              activeCategory === cat.id && (!trimmedQuery || REGIONAL_IDS.has(cat.id))
                ? "active"
                : ""
            }`}
            onClick={() => {
              setActiveCategory(cat.id);
              if (!REGIONAL_IDS.has(cat.id)) {
                setSearchQuery("");
              }
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {safeHistory.length > 0 && !trimmedQuery && (
        <section className="history-section gloss-panel">
          <div className="section-heading-row">
            <h2>Watch History</h2>
            <span>{safeHistory.length} watched</span>
          </div>
          <div className="history-strip">
            {safeHistory.slice(0, 6).map((entry) => (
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
                  <strong>{entry.title}</strong>
                  <span>{entry.media_type === "tv" ? "Series" : "Movie"}</span>
                </div>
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