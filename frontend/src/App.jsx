import { Routes, Route } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { MovieProvider } from "./context/MovieContext";
import LandingAuth from "./pages/LandingAuth";
import Home from "./pages/Home";
import Favourites from "./pages/Favourites";
import TitleDetail from "./pages/TitleDetail";
import NavBar from "./Components/NavBar";
import "./css/GlassGlossTheme.css";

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
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/title/:mediaType/:id" element={<TitleDetail />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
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