import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  HeartIcon,
  InfoIcon,
} from "./Icons.jsx";
import "./HeroCarousel.css";

const AUTOPLAY_MS = 7000;
const IMG = "https://image.tmdb.org/t/p/";

function formatRelease(date) {
  if (!date) return "";
  const d = new Date(`${date}T00:00:00`);
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function HeroCarousel({ movies = [], loading, favorites, toggleFavorite }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef(null);
  const count = movies.length;

  const go = useCallback(
    (dir) => setIndex((i) => (count ? (i + dir + count) % count : 0)),
    [count],
  );

  useEffect(() => {
    if (paused || count < 2) return undefined;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, count, go]);

  if (loading) {
    return (
      <section className="hero hero-loading" aria-busy="true">
        <div className="hero-slide is-active shimmer" />
      </section>
    );
  }

  if (!count) return null;

  const onTouchStart = (e) => {
    touchStart.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStart.current == null) return;
    const dx = e.changedTouches[0].clientX - touchStart.current;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
    touchStart.current = null;
  };

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Coming soon"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {movies.map((movie, i) => {
        const active = i === index;
        const isFavorite = favorites.some((f) => f.id === movie.id);
        return (
          <article
            key={movie.id}
            className={`hero-slide ${active ? "is-active" : ""}`}
            aria-hidden={!active}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
          >
            <picture className="hero-media">
              {movie.poster_path && (
                <source
                  media="(max-width: 575px)"
                  srcSet={`${IMG}w780${movie.poster_path}`}
                />
              )}
              <img
                src={`${IMG}w1280${movie.backdrop_path}`}
                alt=""
                loading={i === 0 ? "eager" : "lazy"}
              />
            </picture>
            <div className="hero-scrim" />

            <div className="hero-content">
              <span className="hero-eyebrow">
                Coming Soon
                {movie.release_date && (
                  <>
                    <span className="hero-eyebrow-sep" />
                    {formatRelease(movie.release_date)}
                  </>
                )}
              </span>
              <h2 className="hero-title">{movie.title}</h2>
              {movie.overview && (
                <p className="hero-overview">{movie.overview}</p>
              )}
              <div className="hero-actions">
                <Link
                  to={`/movie/${movie.id}`}
                  className="btn-pill btn-pill-primary"
                  tabIndex={active ? 0 : -1}
                >
                  <InfoIcon size={18} />
                  Details
                </Link>
                <button
                  type="button"
                  className={`btn-pill btn-pill-glass btn-circle ${isFavorite ? "is-active" : ""}`}
                  onClick={() => toggleFavorite(movie)}
                  aria-label={
                    isFavorite ? "Remove from favorites" : "Add to favorites"
                  }
                  aria-pressed={isFavorite}
                  tabIndex={active ? 0 : -1}
                >
                  <HeartIcon size={19} filled={isFavorite} />
                </button>
              </div>
            </div>
          </article>
        );
      })}

      {count > 1 && (
        <>
          <button
            type="button"
            className="hero-arrow hero-arrow-prev"
            onClick={() => go(-1)}
            aria-label="Previous"
          >
            <ChevronLeftIcon size={24} />
          </button>
          <button
            type="button"
            className="hero-arrow hero-arrow-next"
            onClick={() => go(1)}
            aria-label="Next"
          >
            <ChevronRightIcon size={24} />
          </button>

          <div className="hero-dots" role="tablist">
            {movies.map((m, i) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to ${m.title}`}
                className={`hero-dot ${i === index ? "is-active" : ""}`}
                onClick={() => setIndex(i)}
              >
                {i === index && !paused && (
                  <span
                    className="hero-dot-progress"
                    style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                  />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default HeroCarousel;
