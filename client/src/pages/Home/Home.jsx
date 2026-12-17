import { useState, useMemo, useEffect, useContext, useRef } from "react";
import { debounce } from "lodash";
import CardMovie from "../../components/CardMovie.jsx";
import HeroCarousel from "../../components/HeroCarousel.jsx";
import MovieRow from "../../components/MovieRow.jsx";
import { SearchIcon, CloseIcon, FlameIcon } from "../../components/Icons.jsx";
import {
  searchMovies,
  getTrendingMovies,
  getUpcomingMovies,
  getMoviesByGenre,
} from "../../services/movieService.js";
import { FavoritesContext } from "../../Contexts/FavoritesContext";
import "./Home.css";

// TMDB genre ids
const GENRES = { action: 28, horror: 27, romance: 10749, animation: 16 };

function useMovies(loader) {
  const [state, setState] = useState({ movies: [], loading: true });
  const loaderRef = useRef(loader);
  useEffect(() => {
    let alive = true;
    loaderRef.current()
      .then(
        (movies) => alive && setState({ movies: movies || [], loading: false }),
      )
      .catch(() => alive && setState({ movies: [], loading: false }));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}

function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { favorites, toggleFavorite } = useContext(FavoritesContext);

  const upcoming = useMovies(getUpcomingMovies);
  const trending = useMovies(getTrendingMovies);
  const action = useMovies(() => getMoviesByGenre(GENRES.action));
  const horror = useMovies(() => getMoviesByGenre(GENRES.horror));
  const romance = useMovies(() => getMoviesByGenre(GENRES.romance));
  const anime = useMovies(() =>
    getMoviesByGenre(GENRES.animation, { with_original_language: "ja" }),
  );

  const heroMovies = useMemo(
    () => upcoming.movies.filter((m) => m.backdrop_path).slice(0, 6),
    [upcoming.movies],
  );

  const runSearch = async (value) => {
    if (!value.trim()) {
      setResults([]);
      setError(null);
      return;
    }
    try {
      setError(null);
      setLoading(true);
      setResults((await searchMovies(value)) || []);
    } catch {
      setError("Failed to fetch movies. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const debouncedSearch = useMemo(() => debounce(runSearch, 450), []);
  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    debouncedSearch.cancel();
    runSearch(query);
  };

  const clearSearch = () => {
    debouncedSearch.cancel();
    setQuery("");
    setResults([]);
    setError(null);
  };

  const isSearching = query.trim().length > 0;

  return (
    <div className="home">
      {!isSearching && (
        <HeroCarousel
          movies={heroMovies}
          loading={upcoming.loading}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      )}

      <div className={`home-search-wrap ${isSearching ? "is-searching" : ""}`}>
        {isSearching && <h1 className="page-title">Search</h1>}
        <form onSubmit={handleSubmit} className="search-field" role="search">
          <SearchIcon size={18} className="search-field-icon" />
          <input
            type="search"
            placeholder="Movies, titles, sagas…"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              debouncedSearch(e.target.value);
            }}
            className="search-input"
            aria-label="Search movies"
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={clearSearch}
              aria-label="Clear search"
            >
              <CloseIcon size={14} strokeWidth={2.2} />
            </button>
          )}
        </form>
      </div>

      {isSearching ? (
        <section className="page-section search-results">
          {loading ? (
            <div className="movies-grid">
              {Array.from({ length: 12 }, (_, i) => (
                <div key={i} className="grid-skeleton shimmer" />
              ))}
            </div>
          ) : error ? (
            <p className="search-message">{error}</p>
          ) : results.length === 0 ? (
            <p className="search-message">No results for “{query.trim()}”.</p>
          ) : (
            <div className="movies-grid">
              {results.map((movie) => (
                <CardMovie
                  key={movie.id}
                  movie={{
                    ...movie,
                    isFavorite: favorites.some((fav) => fav.id === movie.id),
                  }}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          <MovieRow
            title="Trending Movies"
            subtitle="The most watched this week."
            icon={<FlameIcon size={22} />}
            movies={trending.movies}
            loading={trending.loading}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
          <MovieRow
            title="Action"
            subtitle="Explosive chases, epic fights and pure adrenaline."
            movies={action.movies}
            loading={action.loading}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
          <MovieRow
            title="Horror"
            subtitle="Fear, suspense and the films that keep you up at night."
            movies={horror.movies}
            loading={horror.loading}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
          <MovieRow
            title="Romance"
            subtitle="Love stories to fall for, again and again."
            movies={romance.movies}
            loading={romance.loading}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
          <MovieRow
            title="Anime"
            subtitle="The best of Japanese animation."
            movies={anime.movies}
            loading={anime.loading}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        </>
      )}
    </div>
  );
}

export default Home;
