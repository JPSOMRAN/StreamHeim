import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Favourites.css";
import { useMovieContext } from "../context/MovieContext";
import { detectMediaType } from "../services/api";
import MovieCard from "../Components/MovieCard";

function Favourites() {
  const navigate = useNavigate();
  const {
    favourites,
    watchHistory,
    removeFromFavourites,
    removeFromWatchHistory,
  } = useMovieContext();
  const [tab, setTab] = useState("watchlist");
  const activeList = tab === "watchlist" ? favourites : watchHistory;

  const handleMinusRemove = (e, item, mediaType) => {
    e.stopPropagation();
    if (tab === "watchlist") {
      removeFromFavourites(item.id);
    } else {
      removeFromWatchHistory(item.id, mediaType);
    }
  };

  return (
    <div className="favourites">
      <div className="fav-header-bar">
        <h2>{tab === "watchlist" ? "Your Watchlist" : "Watch History"}</h2>
        <div className="fav-switch-group">
          <button
            type="button"
            className={`fav-switch-btn ${tab === "watchlist" ? "active" : ""}`}
            onClick={() => setTab("watchlist")}
          >
            Watchlist ({favourites.length})
          </button>
          <button
            type="button"
            className={`fav-switch-btn ${tab === "history" ? "active" : ""}`}
            onClick={() => setTab("history")}
          >
            History ({watchHistory.length})
          </button>
        </div>
      </div>

      {activeList && activeList.length > 0 ? (
        <div className="movies-grid">
          {activeList.map((movie) => {
            const mediaType = detectMediaType(movie, "movie");
            return (
              <div
                key={`${mediaType}-${movie.id}`}
                style={{ position: "relative", minWidth: 0 }}
              >
                <button
                  type="button"
                  aria-label={`Remove ${movie.title || movie.name || "title"}`}
                  title="Remove"
                  onClick={(e) => handleMinusRemove(e, movie, mediaType)}
                  style={{
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    zIndex: 6,
                    width: "28px",
                    height: "28px",
                    borderRadius: "999px",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    background: "rgba(220, 38, 38, 0.9)",
                    color: "#fff",
                    fontSize: "18px",
                    fontWeight: 700,
                    lineHeight: 1,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  −
                </button>
                <MovieCard
                  movie={{ ...movie, media_type: mediaType }}
                  onSelect={() => navigate(`/title/${mediaType}/${movie.id}`)}
                />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="favourites-empty gloss-panel">
          <h2>
            {tab === "watchlist" ? "No Saved Titles Yet" : "No Watch History Yet"}
          </h2>
          <p>
            {tab === "watchlist"
              ? "Save movies or web series to your watchlist and they will appear here."
              : "Any movie, episode, or trailer you watch on a detail page is tracked here."}
          </p>
        </div>
      )}
    </div>
  );
}


export default Favourites;