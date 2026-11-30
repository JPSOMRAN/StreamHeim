import "../css/MovieCard.css";
import {
  useMovieContext,
  RATING_TIERS,
  calculateWeightedRating,
} from "../context/MovieContext";
import { detectMediaType } from "../services/api";


function MovieCard({ movie, onSelect }) {
  const { isFavourite, addToFavourites, removeFromFavourites, getTitleRating } =
    useMovieContext();
  const favourite = isFavourite(movie.id);
  const mediaType = detectMediaType(movie, "movie");
  const ratingId = getTitleRating(mediaType, movie.id);
  const weighted = calculateWeightedRating(
    movie.vote_average,
    movie.vote_count,
    ratingId
  );
  const activeTier = RATING_TIERS.find((t) => t.id === ratingId);

  function onFavoriteClick(e) {
    e.stopPropagation();
    const normalized = { ...movie, media_type: mediaType };
    if (favourite) removeFromFavourites(movie.id);
    else addToFavourites(normalized);
  }

  return (
    <div
      className="movie-card gloss-card"
      onClick={() => onSelect && onSelect(movie.id, mediaType)}
    >
      <div className="movie-poster">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Poster"
          }
          alt={movie.title}
          loading="lazy"
        />
        <div className="gloss-sheen" />
        <span className="rating-badge">★ {weighted.score.toFixed(1)}</span>
        <span className="type-pill">{mediaType === "tv" ? "Series" : "Movie"}</span>

        <div className="movie-overlay">
          <button
            type="button"
            className={`favorite-btn ${favourite ? "active" : ""}`}
            onClick={onFavoriteClick}
            title={favourite ? "Remove from Watchlist" : "Save to Watchlist"}
          >
            ♥
          </button>
        </div>
      </div>

      <div className="movie-info">
        <h3 title={movie.title}>{movie.title}</h3>
        <div className="movie-subrow">
          <span>{movie.release_date?.split("-")[0] || "—"}</span>
          {activeTier && (
            <span className={`mini-tier-dot ${activeTier.tierClass}`}>
              {activeTier.label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;