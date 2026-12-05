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
  const [loading, setLoading] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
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
        setTrendingRow(safeTrending.slice(0, 8));
        setIndianRow(safeIndian.slice(0, 8));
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

  const visibleCount = isMobile ? 3 : 6;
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

  return (
    <div className="home">
      {/* Featured Showcase Hero */}
      {heroItem && (
        <section
          className="home-hero-banner gloss-panel"
          style={{
            backgroundImage:
              heroItem.backdrop_path || heroItem.poster_path
                ? `linear-gradient(180deg, rgba(11,13,19,0.22) 0%, rgba(11,13,19,0.92) 100%), url(https://image.tmdb.org/t/p/w1280${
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
                className="search-btn"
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
                Open Libraries →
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

      {/* 1-Row Watch History (2 cards side-by-side, "..." truncation, "−" remove) */}
      {safeHistory.length > 0 && (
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

      {/* Trending Spotlight Row */}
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

      {/* Indian Cinema Spotlight Row */}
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