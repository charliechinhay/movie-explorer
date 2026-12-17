import { useRef } from "react";
import CardMovie from "./CardMovie.jsx";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons.jsx";
import "./MovieRow.css";

function MovieRow({
  title,
  subtitle,
  icon,
  movies = [],
  loading,
  favorites,
  toggleFavorite,
}) {
  const trackRef = useRef(null);

  const scroll = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  if (!loading && movies.length === 0) return null;

  return (
    <section className="movie-row">
      <div className="movie-row-header">
        <div>
          <h2 className="movie-row-title">
            {icon && <span className="movie-row-icon">{icon}</span>}
            {title}
          </h2>
          {subtitle && <p className="movie-row-subtitle">{subtitle}</p>}
        </div>
        <div className="movie-row-controls">
          <button
            type="button"
            className="row-arrow"
            onClick={() => scroll(-1)}
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeftIcon size={18} />
          </button>
          <button
            type="button"
            className="row-arrow"
            onClick={() => scroll(1)}
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRightIcon size={18} />
          </button>
        </div>
      </div>

      <div className="movie-row-track" ref={trackRef}>
        {loading
          ? Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="movie-row-item">
                <div className="row-skeleton shimmer" />
              </div>
            ))
          : movies.map((movie) => (
              <div key={movie.id} className="movie-row-item">
                <CardMovie
                  movie={{
                    ...movie,
                    isFavorite: favorites.some((f) => f.id === movie.id),
                  }}
                  toggleFavorite={toggleFavorite}
                />
              </div>
            ))}
      </div>
    </section>
  );
}

export default MovieRow;
