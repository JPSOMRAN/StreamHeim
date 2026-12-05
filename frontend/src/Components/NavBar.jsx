import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useMovieContext } from "../context/MovieContext";
import { detectMediaType } from "../services/api";
import "../css/NavBar.css";

function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { watchHistory, removeFromWatchHistory } = useMovieContext();

  const searchParams = new URLSearchParams(location.search);
  const currentCategory = searchParams.get("category");

  const isTrendingActive =
    location.pathname === "/libraries" && currentCategory === "trending";
  const isLibrariesActive =
    location.pathname === "/libraries" && !isTrendingActive;

  const handleResetHome = () => {
    window.dispatchEvent(new Event("streamheim:reset-home"));
  };

  const safeHistory = Array.isArray(watchHistory) ? watchHistory : [];

  const handleOpenHistory = (entry) => {
    const resolvedType = detectMediaType(entry, entry.media_type || "movie");
    navigate(`/title/${resolvedType}/${entry.id}`, {
      state: { item: { ...entry, media_type: resolvedType } },
    });
  };

  return (
    <aside className="streamheim-nav">
      <div className="nav-top-row">
        <Link to="/" className="navbar-brand" onClick={handleResetHome}>
          <span className="brand-badge">▶</span>
          <span>
            Stream<span className="brand-accent">Heim</span>
          </span>
        </Link>

        <div className="nav-mobile-actions">
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="nav-auth-btn"
              title={`Signed in as ${user.email}`}
            >
              {user.name} • Out
            </button>
          ) : (
            <button
              type="button"
              onClick={logout}
              className="nav-auth-btn signin"
            >
              Sign In
            </button>
          )}
        </div>
      </div>

      <nav className="navbar-links" aria-label="Primary">
        <NavLink
          to="/"
          end
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
          onClick={handleResetHome}
        >
          <span className="nav-icon">⌂</span>
          <span className="nav-text">Home</span>
        </NavLink>

        <NavLink
          to="/favourites"
          className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
        >
          <span className="nav-icon">♡</span>
          <span className="nav-text">Favourites</span>
        </NavLink>

        <Link
          to="/libraries"
          className={`nav-link ${isLibrariesActive ? "active" : ""}`}
        >
          <span className="nav-icon">▤</span>
          <span className="nav-text">Libraries</span>
        </Link>

        <Link
          to="/libraries?category=trending"
          className={`nav-link ${isTrendingActive ? "active" : ""}`}
        >
          <span className="nav-icon">↗</span>
          <span className="nav-text">Trending</span>
        </Link>
      </nav>

      {/* Desktop & Tablet Sidebar Continue Watching */}
      {safeHistory.length > 0 && (
        <div className="sidebar-history-box">
          <div className="sidebar-history-header">
            <span>Continue Watching</span>
            <small>{safeHistory.length}</small>
          </div>
          <div className="sidebar-history-list">
            {safeHistory.slice(0, 3).map((entry) => (
              <div
                key={`side-${entry.media_type}-${entry.id}`}
                className="sidebar-history-card"
                onClick={() => handleOpenHistory(entry)}
              >
                <img
                  src={
                    entry.poster_path
                      ? `https://image.tmdb.org/t/p/w185${entry.poster_path}`
                      : entry.custom_poster_url ||
                        "https://via.placeholder.com/160x90?text=StreamHeim"
                  }
                  alt={entry.title}
                />
                <div className="sidebar-history-meta">
                  <strong title={entry.title}>{entry.title}</strong>
                  <span>{entry.media_type === "tv" ? "Series" : "Movie"}</span>
                </div>
                <button
                  type="button"
                  className="sidebar-history-remove"
                  aria-label={`Remove ${entry.title}`}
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
        </div>
      )}

      <div className="nav-desktop-footer">
        {user ? (
          <button
            type="button"
            onClick={logout}
            className="nav-auth-btn full"
            title={`Signed in as ${user.email}`}
          >
            {user.name} • Sign Out
          </button>
        ) : (
          <button
            type="button"
            onClick={logout}
            className="nav-auth-btn signin full"
          >
            Sign In
          </button>
        )}
      </div>
    </aside>
  );
}

export default NavBar;