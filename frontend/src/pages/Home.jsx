import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MovieCard from "../Components/MovieCard";
import {
  getOttBestPerformers,
  getInTheatresAndUpcoming,
  detectMediaType,
} from "../services/api";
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
  const {
    watchHistory,
    removeFromWatchHistory,
    addToFavourites,
    removeFromFavourites,
    isFavourite,
  } = useMovieContext();

  const [featuredList, setFeaturedList] = useState([]);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [ottBestRow, setOttBestRow] = useState([]);
  const [theatreUpcomingRow, setTheatreUpcomingRow] = useState([]);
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
        const [ottItems, theatreItems] = await Promise.all([
          getOttBestPerformers(),
          getInTheatresAndUpcoming(),
        ]);
        if (cancelled) return;

        const safeOtt = Array.isArray(ottItems) ? ottItems : [];
        const safeTheatre = Array.isArray(theatreItems) ? theatreItems : [];

        const spotlightPool = safeOtt.filter((item) => Boolean(item.backdrop_path));
        setFeaturedList(
          (spotlightPool.length > 0 ? spotlightPool : safeOtt).slice(0, 5)
        );
        setFeaturedIndex(0);
        setOttBestRow(safeOtt.slice(0, 12));
        setTheatreUpcomingRow(safeTheatre.slice(0, 12));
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

  const heroItem = featuredList[featuredIndex] || ottBestRow[0] || null;
  const heroTitle = heroItem?.title || heroItem?.name || "Featured Title";
  const heroType = heroItem ? detectMediaType(heroItem, "movie") : "movie";
  const safeHistory = Array.isArray(watchHistory) ? watchHistory : [];

  const visibleCount =
    viewportWidth <= 640 ? 3 : viewportWidth <= 1024 ? 5 : 7;
  const primaryGenres = HOME_GENRES.slice(0, visibleCount);
  const moreGenres = HOME_GENRES.slice(visibleCount);

  const handleOpenItem = (item, fallbackType = "movie", trailerOnly = false) => {
    const resolvedType = detectMediaType(item, fallbackType);
    const suffix = trailerOnly ? "?autoplay=trailer" : "";
    navigate(`/title/${resolvedType}/${item.id}${suffix}`, {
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

  const handleTogglePlanToWatch = (e, item, resolvedType) => {
    e.stopPropagation();
    if (isFavourite(item.id)) {
      removeFromFavourites(item.id);
    } else {
      addToFavourites({ ...item, media_type: resolvedType });
    }
  };

  return (
    <div className="home">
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

      {heroItem && (
        <section
          className="home-hero-banner gloss-panel"
          style={{
            backgroundImage:
              heroItem.backdrop_path || heroItem.poster_path
                ? `linear-gradient(90deg, rgba(13,17,23,0.94) 0%, rgba(13,17,23,0.54) 58%, rgba(13,17,23,0.22) 100%), url(https://image.tmdb.org/t/p/w1280${
                    heroItem.backdrop_path || heroItem.poster_path
                  })`
                : undefined,
          }}
        >
          <div className="home-hero-content">
            <span className="home-hero-tag">OTT Spotlight</span>
            <h1>{heroTitle}</h1>
            <p>
              {heroItem.overview ||
                "Top-performing OTT movies, recent streaming hits, and upcoming theatrical releases on StreamHeim."}
            </p>
            <div className="home-hero-actions">
              <button
                type="button"
                className="hero-play-btn"
                onClick={() => handleOpenItem(heroItem, heroType, false)}
              >
                ▶ Play
              </button>
              <button
                type="button"
                className="category-pill"
                onClick={() => handleOpenItem(heroItem, heroType, true)}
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
                onClick={() => handleOpenItem(entry, entry.media_type, false)}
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

      <div className="section-heading-row">
        <h2>Best on OTT</h2>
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
          {ottBestRow.map((item) => {
            const resolvedType = detectMediaType(item, "movie");
            return (
              <MovieCard
                movie={{ ...item, media_type: resolvedType }}
                key={`ott-${resolvedType}-${item.id}`}
                onSelect={() => handleOpenItem(item, resolvedType, false)}
              />
            );
          })}
        </div>
      )}

      {!loading && theatreUpcomingRow.length > 0 && (
        <>
          <div className="section-heading-row" style={{ marginTop: "26px" }}>
            <h2>In Theatres &amp; Coming Soon</h2>
            <span>Trailers &amp; Plan to Watch</span>
          </div>

          <div className="theatre-grid">
            {theatreUpcomingRow.map((item) => {
              const resolvedType = detectMediaType(item, "movie");
              const planned = isFavourite(item.id);
              const titleText = item.title || item.name || "Untitled";
              const yearText = (item.release_date || "").slice(0, 4) || "TBA";

              return (
                <div
                  key={`theatre-${resolvedType}-${item.id}`}
                  className="theatre-card gloss-panel"
                  onClick={() => handleOpenItem(item, resolvedType, true)}
                >
                  <div className="theatre-poster-wrap">
                    <img
                      src={
                        item.poster_path
                          ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
                          : "https://via.placeholder.com/300x450?text=StreamHeim"
                      }
                      alt={titleText}
                    />
                    <span className="theatre-badge">
                      {item.release_status || "In Theatres"}
                    </span>
                  </div>

                  <div className="theatre-card-body">
                    <strong title={titleText}>{titleText}</strong>
                    <span className="theatre-meta">
                      {yearText} • ★ {Number(item.vote_average || 0).toFixed(1)}
                    </span>

                    <div className="theatre-actions">
                      <button
                        type="button"
                        className="theatre-trailer-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenItem(item, resolvedType, true);
                        }}
                      >
                        ▶ Trailer
                      </button>
                      <button
                        type="button"
                        className={`theatre-plan-btn ${planned ? "planned" : ""}`}
                        onClick={(e) =>
                          handleTogglePlanToWatch(e, item, resolvedType)
                        }
                      >
                        {planned ? "Planned ✓" : "Plan to Watch"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}


export default Home;