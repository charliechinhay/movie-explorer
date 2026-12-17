import { useContext } from "react";
import { Link } from "react-router-dom";
import CardMovie from "../../components/CardMovie.jsx";
import { HeartIcon, ArrowRightIcon } from "../../components/Icons.jsx";
import { FavoritesContext } from "../../Contexts/FavoritesContext";
import "../Home/Home.css";
import "./Favorites.css";

function Favorites() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  return (
    <section className="page-section favorites-container">
      <header className="favorites-header">
        <h1 className="page-title">Favorites</h1>
        <p className="page-subtitle">
          {favorites.length > 0
            ? `${favorites.length} ${favorites.length === 1 ? "movie" : "movies"} saved`
            : "Your personal collection."}
        </p>
      </header>

      {favorites.length === 0 ? (
        <div className="favorites-empty">
          <div className="favorites-empty-icon">
            <HeartIcon size={30} strokeWidth={1.4} />
          </div>
          <h2>No favorites yet</h2>
          <p>Tap the heart on any movie to save it here.</p>
          <Link to="/home" className="btn-pill btn-pill-primary">
            Explore Movies
            <ArrowRightIcon size={17} />
          </Link>
        </div>
      ) : (
        <div className="movies-grid">
          {favorites.map((movie) => (
            <CardMovie
              key={movie.id}
              movie={{ ...movie, isFavorite: true }}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;
