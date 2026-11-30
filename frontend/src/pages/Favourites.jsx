import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/Favourites.css";
import { useMovieContext } from "../context/MovieContext";
import { detectMediaType } from "../services/api";
import MovieCard from "../Components/MovieCard";

function Favourites() {
  const navigate = useNavigate();
  const { favourites, watchHistory } = useMovieContext();
  const [tab, setTab] = useState("watchlist");

  const activeList = tab === "watchlist" ? favourites : watchHistory;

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
              <MovieCard
                movie={{ ...movie, media_type: mediaType }}
                key={`${mediaType}-${movie.id}`}
                onSelect={() => navigate(`/title/${mediaType}/${movie.id}`)}
              />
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