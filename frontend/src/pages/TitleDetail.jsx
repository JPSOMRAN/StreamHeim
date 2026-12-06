import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  getMovieDetails,
  searchPublicDomainMp4,
  searchOfficialMakerMediaOnYouTube,
  searchFinalShowdownOnYouTube,
  detectMediaType,
} from "../services/api";
import {
  useMovieContext,
  RATING_TIERS,
  calculateWeightedRating,
} from "../context/MovieContext";
import "../css/TitleDetail.css";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.tmdb.org/3";

function getProviderUrl(providerName, title, fallbackLink) {
  const safeTitle = title || "";
  const encoded = encodeURIComponent(safeTitle);
  const name = (providerName || "").toLowerCase();

  if (name.includes("netflix")) return `https://www.netflix.com/search?q=${encoded}`;
  if (name.includes("amazon") || name.includes("prime"))
    return `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encoded}`;
  if (name.includes("hotstar") || name.includes("disney") || name.includes("jio"))
    return `https://www.hotstar.com/in/explore?search_query=${encoded}`;
  if (name.includes("zee5")) return `https://www.zee5.com/search?q=${encoded}`;
  if (name.includes("sonyliv") || name.includes("sony"))
    return `https://www.sonyliv.com/search?q=${encoded}`;
  if (name.includes("apple")) return `https://tv.apple.com/search?term=${encoded}`;
  if (name.includes("youtube"))
    return `https://www.youtube.com/results?search_query=${encoded}+full+movie`;
  if (name.includes("crunchyroll"))
    return `https://www.crunchyroll.com/search?q=${encoded}`;
  if (name.includes("mx"))
    return `https://www.mxplayer.in/search?q=${encoded}`;

  return fallbackLink || `https://www.justwatch.com/in/search?q=${encoded}`;
}

async function fetchWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function TitleDetail() {
  const { mediaType = "movie", id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const playerStageRef = useRef(null);

  const preloadedItem = location.state?.item || null;
  const searchParams = new URLSearchParams(location.search);
  const autoPlayMode = searchParams.get("autoplay");

  const {
    isFavourite,
    addToFavourites,
    removeFromFavourites,
    addToWatchHistory,
    setTitleRating,
    getTitleRating,
  } = useMovieContext();

  const [details, setDetails] = useState(preloadedItem);
  const [relatedCards, setRelatedCards] = useState([]);
  const [loading, setLoading] = useState(!preloadedItem);

  const [publicStream, setPublicStream] = useState(null);
  const [selectedMp4Url, setSelectedMp4Url] = useState(null);
  const [makerMedia, setMakerMedia] = useState({
    fullRelease: null,
    scenes: [],
    playlists: [],
  });
  const [finalScene, setFinalScene] = useState(null);

  const [playerOpen, setPlayerOpen] = useState(false);
  const [activeEmbed, setActiveEmbed] = useState(null);
  const [isFloating, setIsFloating] = useState(false);

  const cleanType = mediaType === "tv" ? "tv" : "movie";
  const numericId = Number(id) || id;
  const savedInWatchlist = isFavourite(numericId);
  const currentRatingId = getTitleRating(cleanType, numericId);

  useEffect(() => {
    let cancelled = false;

    const loadDetail = async () => {
      setLoading(!preloadedItem);
      setPlayerOpen(false);
      setActiveEmbed(null);
      setIsFloating(false);
      setPublicStream(null);
      setSelectedMp4Url(null);
      setMakerMedia({ fullRelease: null, scenes: [], playlists: [] });
      setFinalScene(null);

      try {
        const data = await getMovieDetails(id, cleanType);
        if (cancelled) return;

        const mergedDetails = {
          ...preloadedItem,
          ...data,
          archive_identifier:
            preloadedItem?.archive_identifier || data?.archive_identifier || null,
          youtube_video_id:
            preloadedItem?.youtube_video_id || data?.youtube_video_id || null,
          youtube_distributor:
            preloadedItem?.youtube_distributor || data?.youtube_distributor || null,
        };
        setDetails(mergedDetails);
        setLoading(false);

        if (autoPlayMode === "trailer") {
          const foundTrailer =
            data?.videos?.results?.find(
              (vid) => vid.site === "YouTube" && vid.type === "Trailer"
            ) || data?.videos?.results?.find((vid) => vid.site === "YouTube");
          if (foundTrailer?.key) {
            setPlayerOpen(true);
            setActiveEmbed({ type: "trailer", idOrUrl: foundTrailer.key });
          }
        }

        if (mergedDetails.youtube_video_id) {
          setMakerMedia((prev) => ({
            ...prev,
            fullRelease: {
              videoId: mergedDetails.youtube_video_id,
              title: mergedDetails.title,
              distributor: mergedDetails.youtube_distributor || "YouTube",
            },
          }));
        }

        const isSyntheticId =
          String(id).startsWith("pd-") ||
          String(id).startsWith("yt-") ||
          String(id).startsWith("free-");

        if (!isSyntheticId && API_KEY) {
          fetchWithTimeout(
            `${BASE_URL}/${cleanType}/${id}/similar?api_key=${API_KEY}&page=1`,
            6000
          ).then((relData) => {
            if (cancelled || !relData?.results) return;
            const picked = relData.results
              .filter((item) => item.id !== numericId)
              .slice(0, 5)
              .map((item) => ({
                ...item,
                media_type: detectMediaType(item, cleanType),
                title: item.title || item.name || "Untitled",
                release_date: item.release_date || item.first_air_date || "",
              }));
            setRelatedCards(picked);
          });
        }

        const title = mergedDetails?.title || mergedDetails?.name || "";
        const year =
          (mergedDetails?.release_date || mergedDetails?.first_air_date || "").split(
            "-"
          )[0] || "";
        const runtime = mergedDetails?.runtime || null;

        if (title) {
          searchPublicDomainMp4(
            title,
            year,
            mergedDetails.archive_identifier,
            runtime
          ).then((mp4) => {
            if (!cancelled && mp4) {
              setPublicStream(mp4);
              setSelectedMp4Url(mp4.defaultUrl);
            }
          });

          const ytPromise = mergedDetails.youtube_video_id
            ? Promise.resolve({
                fullRelease: {
                  videoId: mergedDetails.youtube_video_id,
                  title,
                  distributor: mergedDetails.youtube_distributor || "YouTube",
                },
                scenes: [],
                playlists: [],
              })
            : searchOfficialMakerMediaOnYouTube(
                title,
                year,
                mergedDetails?.production_companies || [],
                cleanType === "tv",
                runtime
              );

          ytPromise.then((ytMaker) => {
            if (!cancelled && ytMaker) {
              setMakerMedia(ytMaker);
            }
          });

          searchFinalShowdownOnYouTube(title, year, cleanType === "tv").then(
            (showdown) => {
              if (!cancelled && showdown) {
                setFinalScene(showdown);
              }
            }
          );
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) setLoading(false);
      }
    };

    loadDetail();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return () => {
      cancelled = true;
    };
  }, [id, cleanType, numericId, preloadedItem, autoPlayMode]);

  if (loading || !details) {
    return (
      <div className="detail-page">
        <div className="detail-loading gloss-card">
          Loading title &amp; streaming availability...
        </div>
      </div>
    );
  }

  const title = details.title || details.name || "Untitled";
  const year =
    (details.release_date || details.first_air_date || "").split("-")[0] || "—";
  const runtime = details.runtime || details.episode_run_time?.[0];
  const isSeries = (details.media_type || cleanType) === "tv";

  const weighted = calculateWeightedRating(
    details.vote_average,
    details.vote_count,
    currentRatingId
  );

  const trailer =
    details?.videos?.results?.find(
      (vid) => vid.site === "YouTube" && vid.type === "Trailer"
    ) || details?.videos?.results?.find((vid) => vid.site === "YouTube");

  const allRegions = details?.["watch/providers"]?.results || {};
  const providersData =
    allRegions.IN ||
    allRegions.US ||
    Object.values(allRegions)[0] ||
    {};

  const freeOttProviders = [
    ...(providersData?.free || []),
    ...(providersData?.ads || []),
  ];
  const subscriptionProviders = providersData?.flatrate || [];
  const rentProviders = providersData?.rent || [];

  const fallbackWatchUrl =
    providersData?.link ||
    `https://www.justwatch.com/in/search?q=${encodeURIComponent(title)}`;

  const fullYouTubeId =
    details.youtube_video_id || makerMedia.fullRelease?.videoId || null;
  const hasFreeFullMovie = Boolean(
    selectedMp4Url || fullYouTubeId || freeOttProviders.length > 0
  );
  const canDownloadFree = Boolean(selectedMp4Url);
  const resolvedFinalSceneId =
    finalScene?.videoId || makerMedia.scenes?.[0]?.videoId || null;

  const paidOttNames = Array.from(
    new Set(
      [...subscriptionProviders, ...rentProviders].map((p) => p.provider_name)
    )
  );
  const ottSummaryText =
    paidOttNames.length > 0
      ? paidOttNames.join(", ")
      : "Netflix, Amazon Prime Video, Disney+ Hotstar";

  const normalizedRecord = {
    ...details,
    id: numericId,
    media_type: isSeries ? "tv" : "movie",
    title,
    release_date: details.release_date || details.first_air_date || "",
  };

  const handleToggleFullscreen = async () => {
    const el = playerStageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // ignore fullscreen errors on restricted iframes
    }
  };

  const handleWatchPrimary = () => {
    addToWatchHistory(normalizedRecord);
    setPlayerOpen(true);

    if (selectedMp4Url) {
      setActiveEmbed({ type: "mp4", idOrUrl: selectedMp4Url });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (fullYouTubeId) {
      setActiveEmbed({ type: "yt-video", idOrUrl: fullYouTubeId });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (freeOttProviders.length > 0) {
      window.open(
        getProviderUrl(freeOttProviders[0].provider_name, title, fallbackWatchUrl),
        "_blank",
        "noopener,noreferrer"
      );
    } else if (subscriptionProviders.length > 0) {
      window.open(
        getProviderUrl(
          subscriptionProviders[0].provider_name,
          title,
          fallbackWatchUrl
        ),
        "_blank",
        "noopener,noreferrer"
      );
    } else if (resolvedFinalSceneId) {
      setActiveEmbed({ type: "yt-video", idOrUrl: resolvedFinalSceneId });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (trailer?.key) {
      setActiveEmbed({ type: "trailer", idOrUrl: trailer.key });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePlayFinalScene = () => {
    addToWatchHistory(normalizedRecord);
    if (resolvedFinalSceneId) {
      setPlayerOpen(true);
      setActiveEmbed({ type: "yt-video", idOrUrl: resolvedFinalSceneId });
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.open(
      `https://www.youtube.com/results?search_query=${encodeURIComponent(
        `${title} ${year !== "—" ? year : ""} final showdown ending scene`
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handlePlayScene = (videoId) => {
    addToWatchHistory(normalizedRecord);
    setPlayerOpen(true);
    setActiveEmbed({ type: "yt-video", idOrUrl: videoId });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePlayPlaylist = (playlistId) => {
    addToWatchHistory(normalizedRecord);
    setPlayerOpen(true);
    setActiveEmbed({ type: "yt-playlist", idOrUrl: playlistId });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleWatchlist = () => {
    if (savedInWatchlist) {
      removeFromFavourites(numericId);
    } else {
      addToFavourites(normalizedRecord);
    }
  };

  const handleFreeDownload = () => {
    if (!canDownloadFree) return;
    addToWatchHistory(normalizedRecord);
    const a = document.createElement("a");
    a.href = selectedMp4Url;
    a.download = `${title.replace(/[^a-z0-9]/gi, "_")}_${publicStream.defaultLabel}.mp4`;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const director = details?.credits?.crew?.find((c) => c.job === "Director");
  const producer = details?.credits?.crew?.find(
    (c) => c.job === "Producer" || c.job === "Executive Producer"
  );

  const stageStyle = isFloating
    ? {
        position: "fixed",
        right: "16px",
        bottom: "16px",
        width: "min(340px, calc(100vw - 32px))",
        aspectRatio: "16 / 9",
        zIndex: 999,
        margin: 0,
      }
    : undefined;

  return (
    <div className="detail-page">
      <div className="detail-top-bar">
        <button
          type="button"
          className="gloss-action-btn"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
        <span className="detail-type-tag">
          {isSeries ? "Web Series Detail" : "Movie Detail"}
        </span>
      </div>

      {/* Big Rectangle Player Stage: Trailer on load, full movie/scene on click */}
      <div
        ref={playerStageRef}
        style={stageStyle}
        className={`big-player-stage gloss-card ${isFloating ? "floating-mini-stage" : ""}`}
      >
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            zIndex: 10,
            display: "flex",
            gap: "6px",
          }}
        >
          <button
            type="button"
            className="gloss-action-btn"
            onClick={() => setIsFloating((prev) => !prev)}
          >
            {isFloating ? "Expand" : "Minimize"}
          </button>
          <button
            type="button"
            className="gloss-action-btn"
            onClick={handleToggleFullscreen}
          >
            Fullscreen
          </button>
        </div>

        {playerOpen && activeEmbed?.type === "mp4" ? (
          <video
            key={activeEmbed.idOrUrl}
            src={activeEmbed.idOrUrl}
            controls
            autoPlay
            className="stage-media"
          />
        ) : playerOpen && activeEmbed?.type === "yt-video" ? (
          <iframe
            key={activeEmbed.idOrUrl}
            src={`https://www.youtube.com/embed/${activeEmbed.idOrUrl}?autoplay=1`}
            title={title}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="stage-media"
          />
        ) : playerOpen && activeEmbed?.type === "yt-playlist" ? (
          <iframe
            key={activeEmbed.idOrUrl}
            src={`https://www.youtube.com/embed/videoseries?list=${activeEmbed.idOrUrl}&autoplay=1`}
            title={`${title} Playlist`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="stage-media"
          />
        ) : trailer?.key ? (
          <iframe
            key={trailer.key}
            src={`https://www.youtube.com/embed/${trailer.key}${
              autoPlayMode === "trailer" ? "?autoplay=1" : ""
            }`}
            title={`${title} Trailer`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="stage-media"
          />
        ) : resolvedFinalSceneId ? (
          <iframe
            key={resolvedFinalSceneId}
            src={`https://www.youtube.com/embed/${resolvedFinalSceneId}`}
            title={`${title} Final Scene`}
            allow="autoplay; encrypted-media"
            allowFullScreen
            className="stage-media"
          />
        ) : (
          <div
            className="stage-backdrop-fallback"
            style={{
              backgroundImage: `url(${
                details.backdrop_path
                  ? `https://image.tmdb.org/t/p/w1280${details.backdrop_path}`
                  : ""
              })`,
            }}
          >
            <span>Preview unavailable — {title}</span>
          </div>
        )}
      </div>

      <div className="detail-info-grid">
        <div className="detail-primary-panel gloss-card">
          <div className="detail-heading-row">
            <div>
              <h1>{title}</h1>
              <div className="detail-meta-strip">
                <span className="tmdb-score">
                  ★ {weighted.score.toFixed(2)} ({weighted.count.toLocaleString()} votes)
                </span>
                <span>{year}</span>
                {runtime && (
                  <span>
                    {isSeries ? `~${runtime} min/ep` : `${runtime} min`}
                  </span>
                )}
                <span>
                  {(details.genres || []).map((g) => g.name).join(" • ")}
                </span>
              </div>

              {hasFreeFullMovie ? (
                <div className="maker-credit-badge">
                  ✓ Free Movie Available
                  {makerMedia.fullRelease?.distributor || details.youtube_distributor
                    ? ` via ${
                        makerMedia.fullRelease?.distributor ||
                        details.youtube_distributor
                      }`
                    : freeOttProviders.length > 0
                    ? ` on ${freeOttProviders.map((p) => p.provider_name).join(", ")}`
                    : ""}
                </div>
              ) : (
                <div className="maker-credit-badge">
                  Free Movie: N/A — Watch on {ottSummaryText}
                </div>
              )}
            </div>

            <div className="detail-cta-group">
              <button
                type="button"
                className="gloss-action-btn watch-btn"
                onClick={handleWatchPrimary}
              >
                {selectedMp4Url || fullYouTubeId
                  ? isSeries
                    ? "▶ Watch Full Episode"
                    : "▶ Watch Full Movie (Free)"
                  : freeOttProviders.length > 0
                  ? `▶ Watch Free on ${freeOttProviders[0].provider_name}`
                  : `Free Movie N/A • Watch on ${
                      paidOttNames[0] || "OTT"
                    } ↗`}
              </button>

              {!hasFreeFullMovie && (
                <button
                  type="button"
                  className="gloss-action-btn showdown-btn"
                  onClick={handlePlayFinalScene}
                >
                  ⚡ Final Scene
                </button>
              )}

              {trailer?.key && (
                <button
                  type="button"
                  className="gloss-action-btn"
                  onClick={() => {
                    setPlayerOpen(true);
                    setActiveEmbed({ type: "trailer", idOrUrl: trailer.key });
                  }}
                >
                  Trailer
                </button>
              )}

              <button
                type="button"
                className={`gloss-action-btn watchlist-btn ${
                  savedInWatchlist ? "saved" : ""
                }`}
                onClick={handleToggleWatchlist}
              >
                {savedInWatchlist ? "✓ Plan to Watch" : "+ Plan to Watch"}
              </button>

              <button
                type="button"
                className={`gloss-action-btn dl-btn ${
                  canDownloadFree ? "available" : "locked"
                }`}
                onClick={handleFreeDownload}
                disabled={!canDownloadFree}
                title={
                  canDownloadFree
                    ? `Download public-domain ${publicStream.defaultLabel} MP4`
                    : "Free Movie Download: N/A"
                }
              >
                ⬇{" "}
                {canDownloadFree
                  ? `Download (${publicStream.defaultLabel})`
                  : "Free Download: N/A"}
              </button>

              {publicStream?.qualities?.length > 1 && (
                <select
                  className="gloss-action-btn"
                  value={selectedMp4Url}
                  onChange={(e) => {
                    setSelectedMp4Url(e.target.value);
                    if (activeEmbed?.type === "mp4") {
                      setActiveEmbed({ type: "mp4", idOrUrl: e.target.value });
                    }
                  }}
                  aria-label="Download quality"
                >
                  {publicStream.qualities.map((q) => (
                    <option
                      key={q.label}
                      value={q.url}
                      style={{ background: "#0b0d13", color: "#fff" }}
                    >
                      {q.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <p className="detail-synopsis">
            {details.overview || "Synopsis not available for this title."}
          </p>

          {(director || producer) && (
            <div className="crew-strip">
              {director && (
                <span>
                  <strong>Director:</strong> {director.name}
                </span>
              )}
              {producer && (
                <span>
                  <strong>Producer:</strong> {producer.name}
                </span>
              )}
            </div>
          )}

          <div className="ott-bar-box">
            <span className="tier-label">
              {hasFreeFullMovie
                ? "Where to Watch (Free & OTT):"
                : "Free Movie: N/A — Watch on OTT:"}
            </span>
            <div className="ott-chip-row">
              {freeOttProviders.map((p) => (
                <a
                  key={`free-${p.provider_id}`}
                  href={getProviderUrl(p.provider_name, title, fallbackWatchUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ott-pill free-ott"
                >
                  {p.logo_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w92${p.logo_path}`}
                      alt={p.provider_name}
                    />
                  )}
                  <span>{p.provider_name} (Free) ↗</span>
                </a>
              ))}

              {subscriptionProviders.map((p) => (
                <a
                  key={`sub-${p.provider_id}`}
                  href={getProviderUrl(p.provider_name, title, fallbackWatchUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ott-pill"
                >
                  {p.logo_path && (
                    <img
                      src={`https://image.tmdb.org/t/p/w92${p.logo_path}`}
                      alt={p.provider_name}
                    />
                  )}
                  <span>{p.provider_name} ↗</span>
                </a>
              ))}

              {subscriptionProviders.length === 0 &&
                rentProviders.map((p) => (
                  <a
                    key={`rent-${p.provider_id}`}
                    href={getProviderUrl(p.provider_name, title, fallbackWatchUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ott-pill"
                  >
                    {p.logo_path && (
                      <img
                        src={`https://image.tmdb.org/t/p/w92${p.logo_path}`}
                        alt={p.provider_name}
                      />
                    )}
                    <span>{p.provider_name} (Rent) ↗</span>
                  </a>
                ))}

              {freeOttProviders.length === 0 &&
                subscriptionProviders.length === 0 &&
                rentProviders.length === 0 && (
                  <>
                    <a
                      href={`https://www.netflix.com/search?q=${encodeURIComponent(
                        title
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ott-pill"
                    >
                      <span>Netflix ↗</span>
                    </a>
                    <a
                      href={`https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${encodeURIComponent(
                        title
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ott-pill"
                    >
                      <span>Amazon Prime Video ↗</span>
                    </a>
                    <a
                      href={`https://www.hotstar.com/in/explore?search_query=${encodeURIComponent(
                        title
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ott-pill"
                    >
                      <span>Disney+ Hotstar ↗</span>
                    </a>
                  </>
                )}
            </div>
          </div>

          <div className="tier-rating-box">
            <span className="tier-label">Rate This Title:</span>
            <div className="tier-buttons">
              {RATING_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  className={`tier-pill ${tier.tierClass} ${
                    currentRatingId === tier.id ? "selected" : ""
                  }`}
                  onClick={() => setTitleRating(cleanType, numericId, tier.id)}
                >
                  {tier.label} ({tier.score.toFixed(1)})
                </button>
              ))}
            </div>
          </div>

          {makerMedia.scenes.length > 0 && (
            <div className="maker-media-section">
              <h3>Official Scenes &amp; Clips</h3>
              <div className="maker-media-grid">
                {makerMedia.scenes.map((scene) => (
                  <div
                    key={scene.videoId}
                    className="maker-media-card gloss-inset"
                    onClick={() => handlePlayScene(scene.videoId)}
                  >
                    {scene.thumbnail && (
                      <img src={scene.thumbnail} alt={scene.title} />
                    )}
                    <div className="maker-media-meta">
                      <strong>▶ {scene.title}</strong>
                      <span>{scene.channelTitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {makerMedia.playlists.length > 0 && (
            <div className="maker-media-section">
              <h3>Official Maker &amp; Distributor Playlists</h3>
              <div className="maker-media-grid">
                {makerMedia.playlists.map((pl) => (
                  <div
                    key={pl.playlistId}
                    className="maker-media-card gloss-inset"
                    onClick={() => handlePlayPlaylist(pl.playlistId)}
                  >
                    {pl.thumbnail && <img src={pl.thumbnail} alt={pl.title} />}
                    <div className="maker-media-meta">
                      <strong>☰ {pl.title}</strong>
                      <span>{pl.channelTitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {details.credits?.cast?.length > 0 && (
            <div className="detail-cast-section">
              <h3>Cast</h3>
              <div className="detail-cast-row">
                {details.credits.cast.slice(0, 6).map((person) => (
                  <div key={person.id} className="detail-cast-chip gloss-inset">
                    <img
                      src={
                        person.profile_path
                          ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                          : "https://via.placeholder.com/80x80?text=Cast"
                      }
                      alt={person.name}
                    />
                    <div>
                      <strong>{person.name}</strong>
                      <span>{person.character}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {relatedCards.length > 0 && (
        <section className="related-strip-section">
          <h2>Related {isSeries ? "Series" : "Movies"}</h2>
          <div className="related-rect-grid">
            {relatedCards.map((rel) => (
              <div
                key={`${rel.media_type}-${rel.id}`}
                className="related-rect-card gloss-card"
                onClick={() =>
                  navigate(`/title/${rel.media_type}/${rel.id}`, {
                    state: { item: rel },
                  })
                }
              >
                <img
                  src={
                    rel.backdrop_path || rel.poster_path
                      ? `https://image.tmdb.org/t/p/w500${
                          rel.backdrop_path || rel.poster_path
                        }`
                      : "https://via.placeholder.com/420x240?text=StreamHeim"
                  }
                  alt={rel.title}
                />
                <div className="related-rect-caption">
                  <strong>{rel.title}</strong>
                  <span>
                    {(rel.release_date || "").slice(0, 4) || "—"} • ★{" "}
                    {rel.vote_average?.toFixed(1) || "—"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


export default TitleDetail;