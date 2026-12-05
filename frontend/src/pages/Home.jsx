import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "../Components/MovieCard";
import { getMoviesByCategory, detectMediaType } from "../services/api";
import { useMovieContext } from "../context/MovieContext";
import "../css/Home.css";

const HOME_GENRES = [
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
  { id: "trending", label: "Trending" },
];

function Home() {
  const navigate = useNavigate();
  const { watchHistory, removeFromWatchHistory } = useMovieContext();

  const [featuredList, setFeaturedList] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [trendingRow, setTrendingRow] = useState([]);
  const [indianRow, setIndianRow] = useState([]);
  const [quickSearch, setQuickSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1280
  );

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    let cancelled = false;

    const loadHomeData = async () => {
      setLoading(true);
      try {
        const [trendingItems, indianItems] = await Promise.all([
          getMoviesByCategory("trending"),
          getMoviesByCategory("indian"),
        ]);
        if (cancelled) return;

        const safeTrending = Array.isArray(trendingItems) ? trendingItems : [];
        const safeIndian = Array.isArray(indianItems) ? indianItems : [];

        setFeaturedList(safeTrending.slice(0, 5));
        setFeaturedIndex(0);
        setTrendingRow(safeTrending.slice(0, 12));
        setIndianRow(safeIndian.slice(0, 12));
      } catch (err) {
        console.error(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadHomeData();
    return () => {
      cancelled = true;
    };
  }, []);

  const heroItem = featuredList[featuredIndex] || trendingRow[0] || null;
  const heroTitle = heroItem?.title || heroItem?.name || "Featured Title";
  const heroType = heroItem ? detectMediaType(heroItem, "movie") : "movie";
  const safeHistory = Array.isArray(watchHistory) ? watchHistory : [];

  // Mobile: 3 pills + More; Tablet: 5 pills + More; Desktop: 7 pills + More
  const visibleCount =
    viewportWidth <= 640 ? 3 : viewportWidth <= 1024 ? 5 : 7;
  const primaryGenres = HOME_GENRES.slice(0, visibleCount);
  const moreGenres = HOME_GENRES.slice(visibleCount);

  const handleOpenItem = (item, fallbackType = "movie") => {
    const resolvedType = detectMediaType(item, fallbackType);
    navigate(`/title/${resolvedType}/${item.id}`, {
      state: { item: { ...item, media_type: resolvedType } },
    });
  };

  const handleJumpToLibrary = (categoryId) => {
    setMoreOpen(false);
    navigate(
      categoryId === "all"
        ? "/libraries"
        : `/libraries?category=${encodeURIComponent(categoryId)}`
    );
  };

  const handleQuickSearchSubmit = (e) => {
    e.preventDefault();
    const q = quickSearch.trim();
    navigate(q ? `/libraries?q=${encodeURIComponent(q)}` : "/libraries");
  };

  return (
    <div className="home">
      {/* Top Search Bar matching Desktop/Tablet/Mobile mockups */}
      <form onSubmit={handleQuickSearchSubmit} className="search-form gloss-panel">
        <input
          type="text"
          placeholder="Search movies, series, shows..."
          className="search-input"
          value={quickSearch}
          onChange={(e) => setQuickSearch(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>

      {/* Featured Showcase Hero */}
      {heroItem && (
        <section
          className="home-hero-banner gloss-panel"
          style={{
            backgroundImage:
              heroItem.backdrop_path || heroItem.poster_path
                ? `linear-gradient(90deg, rgba(13,17,23,0.92) 0%, rgba(13,17,23,0.52) 55%, rgba(13,17,23,0.22) 100%), url(https://image.tmdb.org/t/p/w1280${
                    heroItem.backdrop_path || heroItem.poster_path
                  })`
                : undefined,
          }}
        >
          <div className="home-hero-content">
            <span className="home-hero-tag">Featured Spotlight</span>
            <h1>{heroTitle}</h1>
            <p>
              {heroItem.overview ||
                "Explore verified free releases, Indian cinema, and top-rated genres on StreamHeim."}
            </p>
            <div className="home-hero-actions">
              <button
                type="button"
                className="hero-play-btn"
                onClick={() => handleOpenItem(heroItem, heroType)}
              >
                ▶ Play
              </button>
              <button
                type="button"
                className="category-pill"
                onClick={() => handleOpenItem(heroItem, heroType)}
              >
                Watch Trailer
              </button>
              <button
                type="button"
                className="category-pill"
                onClick={() => navigate("/libraries")}
              >
                Libraries →
              </button>
            </div>
          </div>

          {featuredList.length > 1 && (
            <div className="home-hero-dots">
              {featuredList.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Featured slide ${idx + 1}`}
                  className={`hero-dot ${idx === featuredIndex ? "active" : ""}`}
                  onClick={() => setFeaturedIndex(idx)}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 1-Row Genre & Discovery Filter Bar */}
      <div className="filter-bar-wrapper">
        <div className="category-tabs">
          {primaryGenres.map((genre) => (
            <button
              key={genre.id}
              type="button"
              className="category-pill"
              onClick={() => handleJumpToLibrary(genre.id)}
            >
              {genre.label}
            </button>
          ))}
          <button
            type="button"
            className="category-pill"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
          >
            More {moreOpen ? "▴" : "▾"}
          </button>
        </div>

        {moreOpen && (
          <div className="more-categories-drawer gloss-panel">
            {moreGenres.map((genre) => (
              <button
                key={genre.id}
                type="button"
                className="category-pill"
                onClick={() => handleJumpToLibrary(genre.id)}
              >
                {genre.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 1-Row Continue Watching / Watch History (2 cards side-by-side, "..." truncation, "−" remove) */}
      {safeHistory.length > 0 && (
        <section className="history-section gloss-panel">
          <div className="section-heading-row">
            <h2>Continue Watching</h2>
            <span>{safeHistory.length} watched</span>
          </div>
          <div className="history-strip">
            {safeHistory.slice(0, 2).map((entry) => (
              <div
                key={`${entry.media_type}-${entry.id}`}
                className="history-rect-card"
                onClick={() => handleOpenItem(entry, entry.media_type)}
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

      {/* Trending Now Grid (6 cols desktop, 4 cols tablet, 2 cols mobile — zero horizontal bleed) */}
      <div className="section-heading-row">
        <h2>Trending Now</h2>
        <button
          type="button"
          className="category-pill"
          onClick={() => handleJumpToLibrary("trending")}
        >
          See All
        </button>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="movies-grid">
          {trendingRow.map((item) => {
            const resolvedType = detectMediaType(item, "movie");
            return (
              <MovieCard
                movie={{ ...item, media_type: resolvedType }}
                key={`trend-${resolvedType}-${item.id}`}
                onSelect={() => handleOpenItem(item, resolvedType)}
              />
            );
          })}
        </div>
      )}

      {/* Indian Cinema Grid */}
      {!loading && indianRow.length > 0 && (
        <>
          <div className="section-heading-row" style={{ marginTop: "24px" }}>
            <h2>Popular in India</h2>
            <button
              type="button"
              className="category-pill"
              onClick={() => handleJumpToLibrary("indian")}
            >
              See All
            </button>
          </div>
          <div className="movies-grid">
            {indianRow.map((item) => {
              const resolvedType = detectMediaType(item, "movie");
              return (
                <MovieCard
                  movie={{ ...item, media_type: resolvedType }}
                  key={`ind-${resolvedType}-${item.id}`}
                  onSelect={() => handleOpenItem(item, resolvedType)}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export default Home;