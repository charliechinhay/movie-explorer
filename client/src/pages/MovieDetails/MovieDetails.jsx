import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { getMovieDetails } from "../../services/movieService";
import RenderStar from "../../components/renderStar/RenderStar";
import {
  PlayIcon,
  FilmIcon,
  HeartIcon,
  ShareIcon,
  CalendarIcon,
  ClockIcon,
} from "../../components/Icons.jsx";
import { FavoritesContext } from "../../Contexts/FavoritesContext";
import "./MovieDetails.css";

function formatRuntime(min) {
  if (!min) return null;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return h ? `${h} h ${m} min` : `${m} min`;
}

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const isFavorite = favorites.some((fav) => fav.id === parseInt(id));

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(false);
        const data = await getMovieDetails(id);
        setMovie(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="details-hero details-hero-loading shimmer" aria-busy />
    );
  }

  if (error || !movie || !movie.id) {
    return <p className="movie-details-not-found">Movie not found.</p>;
  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;
  const year = movie.release_date?.slice(0, 4);
  const runtime = formatRuntime(movie.runtime);
  const genres = movie.genres?.map((g) => g.name) || [];

  const handleShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: movie.title, url });
      else await navigator.clipboard?.writeText(url);
    } catch (err) {
      if (err?.name !== "AbortError") console.warn("Share failed:", err);
    }
  };

  return (
    <article className="movie-details">
      <div className={`details-hero ${backdropUrl ? "" : "no-backdrop"}`}>
        {backdropUrl && (
          <img className="details-hero-img" src={backdropUrl} alt="" />
        )}
        <div className="details-hero-scrim" />

        <div className="details-hero-content">
          {movie.tagline && <p className="eyebrow">{movie.tagline}</p>}
          <h1 className="details-title">{movie.title}</h1>

          <p className="details-meta">
            {[year, runtime, genres.slice(0, 3).join(", ")]
              .filter(Boolean)
              .map((part, i) => (
                <span key={i}>{part}</span>
              ))}
          </p>

          <div className="details-actions">
            <button className="btn-pill btn-pill-primary">
              <PlayIcon size={16} />
              Play
            </button>
            <button className="btn-pill btn-pill-glass">
              <FilmIcon size={18} />
              Trailer
            </button>
            <button
              className={`btn-pill btn-pill-glass btn-circle ${isFavorite ? "is-active" : ""}`}
              onClick={() => toggleFavorite(movie)}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              aria-pressed={isFavorite}
            >
              <HeartIcon size={19} filled={isFavorite} />
            </button>
            <button
              className="btn-pill btn-pill-glass btn-circle"
              onClick={handleShare}
              aria-label="Share"
            >
              <ShareIcon size={18} />
            </button>
          </div>
        </div>
      </div>

      <div
        className={`page-section details-body ${posterUrl ? "" : "no-poster"}`}
      >
        {posterUrl && (
          <img src={posterUrl} alt={movie.title} className="details-poster" />
        )}

        <div className="details-info">
          <h2 className="details-section-title">About</h2>
          <p className="details-overview">
            {movie.overview || "No overview available."}
          </p>

          <dl className="details-facts">
            <div>
              <dt>Rating</dt>
              <dd>
                {movie.vote_count > 0 ? (
                  <RenderStar rating={movie.vote_average} />
                ) : (
                  <span className="details-muted">Not rated yet</span>
                )}
              </dd>
            </div>
            {movie.release_date && (
              <div>
                <dt>
                  <CalendarIcon size={14} /> Release Date
                </dt>
                <dd>
                  {new Date(
                    `${movie.release_date}T00:00:00`,
                  ).toLocaleDateString("en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </dd>
              </div>
            )}
            {runtime && (
              <div>
                <dt>
                  <ClockIcon size={14} /> Runtime
                </dt>
                <dd>{runtime}</dd>
              </div>
            )}
            {genres.length > 0 && (
              <div>
                <dt>Genres</dt>
                <dd className="details-genres">
                  {genres.map((g) => (
                    <span key={g} className="genre-chip">
                      {g}
                    </span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </article>
  );
}
export default MovieDetails;
