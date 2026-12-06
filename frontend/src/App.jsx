import { Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { MovieProvider, useMovieContext } from "./context/MovieContext";
import LandingAuth from "./pages/LandingAuth";
import Home from "./pages/Home";
import Libraries from "./pages/Libraries";
import Favourites from "./pages/Favourites";
import TitleDetail from "./pages/TitleDetail";
import NavBar from "./Components/NavBar";
import "./css/GlassGlossTheme.css";

function FloatingMiniPlayer() {
  const navigate = useNavigate();
  const { floatingPlayer, closeFloatingPlayer } = useMovieContext();

  if (!floatingPlayer?.idOrUrl) return null;

  const handleExpand = () => {
    const { mediaType = "movie", itemId } = floatingPlayer;
    closeFloatingPlayer();
    if (itemId) {
      navigate(`/title/${mediaType}/${itemId}`);
    }
  };

  return (
    <div className="floating-mini-player gloss-panel">
      <div className="floating-mini-bar">
        <span className="floating-mini-title" title={floatingPlayer.title}>
          {floatingPlayer.title || "Now Playing"}
        </span>
        <div className="floating-mini-actions">
          <button
            type="button"
            className="floating-mini-btn"
            onClick={handleExpand}
            title="Expand to full detail view"
          >
            ⤢
          </button>
          <button
            type="button"
            className="floating-mini-btn close"
            onClick={closeFloatingPlayer}
            title="Close mini-player"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="floating-mini-frame">
        {floatingPlayer.type === "mp4" ? (
          <video
            src={floatingPlayer.idOrUrl}
            controls
            autoPlay
            className="floating-mini-media"
          />
        ) : floatingPlayer.type === "yt-playlist" ? (
          <iframe
            src={`https://www.youtube.com/embed/videoseries?list=${floatingPlayer.idOrUrl}&autoplay=1`}
            title={floatingPlayer.title || "Playlist"}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="floating-mini-media"
          />
        ) : (
          <iframe
            src={`https://www.youtube.com/embed/${floatingPlayer.idOrUrl}?autoplay=1`}
            title={floatingPlayer.title || "Video"}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="floating-mini-media"
          />
        )}
      </div>
    </div>
  );
}

function AppShell() {
  const { hasEnteredApp } = useAuth();

  if (!hasEnteredApp) {
    return <LandingAuth />;
  }

  return (
    <div className="streamheim-shell">
      <NavBar />
      <main className="streamheim-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/libraries" element={<Libraries />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/title/:mediaType/:id" element={<TitleDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <FloatingMiniPlayer />
    </div>
  );
}


function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <AppShell />
      </MovieProvider>
    </AuthProvider>
  );
}

export default App;