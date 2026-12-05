import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useMovieContext = () => useContext(MovieContext);

// eslint-disable-next-line react-refresh/only-export-components
export const RATING_TIERS = [
  { id: "peak_goat", label: "Peak GOAT", score: 10.0, tierClass: "tier-green-dark" },
  { id: "good", label: "Good Watch", score: 8.5, tierClass: "tier-green-light" },
  { id: "okay_fine", label: "Okay Fine", score: 6.5, tierClass: "tier-yellow" },
  { id: "mid", label: "Mid / Skippable", score: 4.0, tierClass: "tier-orange" },
  { id: "trash_curse", label: "Trash / Curse on Humanity", score: 1.5, tierClass: "tier-red" },
];

// eslint-disable-next-line react-refresh/only-export-components
export function calculateWeightedRating(baseAverage = 0, baseCount = 0, ratingId = null) {
  const tier = RATING_TIERS.find((t) => t.id === ratingId);
  const avg = Number(baseAverage) || 0;
  // Use a realistic effective baseline count so single-user votes visibly shift the decimal
  const count = Math.max(1, Math.min(Number(baseCount) || 20, 40));

  if (!tier) {
    return {
      score: avg,
      count: Number(baseCount) || 0,
      tier: null,
    };
  }

  const blended = (avg * count + tier.score) / (count + 1);
  return {
    score: Number(blended.toFixed(2)),
    count: (Number(baseCount) || 0) + 1,
    tier,
  };
}

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState(() => {
    try {
      const storedFavs = localStorage.getItem("favourites");
      return storedFavs ? JSON.parse(storedFavs) : [];
    } catch {
      return [];
    }
  });

  const [watchHistory, setWatchHistory] = useState(() => {
    try {
      const storedHistory = localStorage.getItem("streamheim_history");
      return storedHistory ? JSON.parse(storedHistory) : [];
    } catch {
      return [];
    }
  });

  const [userRatings, setUserRatings] = useState(() => {
    try {
      const storedRatings = localStorage.getItem("streamheim_ratings");
      return storedRatings ? JSON.parse(storedRatings) : {};
    } catch {
      return {};
    }
  });

  // Persistent floating mini-player state across routes
  const [floatingPlayer, setFloatingPlayer] = useState(null);

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem("streamheim_history", JSON.stringify(watchHistory));
  }, [watchHistory]);

  useEffect(() => {
    localStorage.setItem("streamheim_ratings", JSON.stringify(userRatings));
  }, [userRatings]);

  const addToFavourites = (movie) => {
    setFavourites((prev) =>
      prev.some((item) => item.id === movie.id) ? prev : [movie, ...prev]
    );
  };

  const removeFromFavourites = (movieId) => {
    setFavourites((prev) => prev.filter((movie) => movie.id !== movieId));
  };

  const isFavourite = (movieId) => {
    return favourites.some((movie) => movie.id === movieId);
  };

  const addToWatchHistory = (item) => {
    if (!item?.id) return;
    const entry = {
      id: item.id,
      media_type: item.media_type || "movie",
      title: item.title || item.name || "Untitled",
      poster_path: item.poster_path || null,
      release_date: item.release_date || item.first_air_date || "",
      vote_average: item.vote_average || 0,
      vote_count: item.vote_count || 0,
      watchedAt: new Date().toISOString(),
    };

    setWatchHistory((prev) => {
      const filtered = prev.filter(
        (x) => !(x.id === entry.id && x.media_type === entry.media_type)
      );
      return [entry, ...filtered].slice(0, 24);
    });
  };

  const removeFromWatchHistory = (itemId, mediaType = null) => {
    setWatchHistory((prev) =>
      prev.filter((x) => {
        if (mediaType) {
          return !(x.id === itemId && x.media_type === mediaType);
        }
        return x.id !== itemId;
      })
    );
  };

  const openFloatingPlayer = (payload) => {
    if (!payload?.idOrUrl) return;
    setFloatingPlayer(payload);
  };

  const closeFloatingPlayer = () => {
    setFloatingPlayer(null);
  };

  const setTitleRating = (mediaType, id, ratingId) => {
    const key = `${mediaType || "movie"}-${id}`;
    setUserRatings((prev) => {
      if (prev[key] === ratingId) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: ratingId };
    });
  };

  const getTitleRating = (mediaType, id) => {
    const key = `${mediaType || "movie"}-${id}`;
    return userRatings[key] || null;
  };

  const value = {
    favourites,
    addToFavourites,
    removeFromFavourites,
    isFavourite,
    watchHistory,
    addToWatchHistory,
    removeFromWatchHistory,
    floatingPlayer,
    openFloatingPlayer,
    closeFloatingPlayer,
    setTitleRating,
    getTitleRating,
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};