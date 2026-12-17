import { Link } from "react-router-dom";
import { HeartIcon, StarIcon, FilmIcon } from "./Icons.jsx";
import "./CardMovie.css";

function CardMovie({ movie, toggleFavorite }) {
  const imageUrl = movie.poster_path
    ? "https://image.tmdb.org/t/p/w500" + movie.poster_path
    : null;

  const year = movie.release_date?.slice(0, 4);

  return (
    <article className="movie-card">
      <div className="movie-card-media">
        <Link
          to={`/movie/${movie.id}`}
          className="movie-card-link"
          aria-label={movie.title}
        >
          {imageUrl ? (
            <img src={imageUrl} alt={movie.title} loading="lazy" />
          ) : (
            <div className="movie-card-fallback">
              <FilmIcon size={32} strokeWidth={1.25} />
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => toggleFavorite(movie)}
          className={`movie-card-fav ${movie.isFavorite ? "is-favorite" : ""}`}
          aria-label={
            movie.isFavorite ? "Remove from favorites" : "Add to favorites"
          }
          aria-pressed={!!movie.isFavorite}
        >
          <HeartIcon size={16} filled={movie.isFavorite} />
        </button>
      </div>

      <Link to={`/movie/${movie.id}`} className="movie-card-meta">
        <h3 className="movie-card-title">{movie.title}</h3>
        <p className="movie-card-sub">
          {year}
          {movie.vote_average > 0 && (
            <>
              {year && <span className="dot">·</span>}
              <StarIcon size={11} filled className="movie-card-star" />
              {movie.vote_average.toFixed(1)}
            </>
          )}
        </p>
      </Link>
    </article>
  );
}
export default CardMovie;
