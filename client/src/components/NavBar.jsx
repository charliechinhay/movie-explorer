import { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FavoritesContext } from "../Contexts/FavoritesContext.jsx";
import { FilmIcon, HeartIcon, PlayIcon } from "./Icons.jsx";
import "./NavBar.css";

function NavBar() {
  const { favorites } = useContext(FavoritesContext);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-nav-inner">
        <Link className="site-nav-brand" to="/" aria-label="MovieX home">
          <span className="brand-mark">
            <PlayIcon size={11} />
          </span>
          MovieX
        </Link>

        <nav className="site-nav-links" aria-label="Main">
          <NavLink to="/home" className="site-nav-link">
            <FilmIcon size={17} />
            <span>Home</span>
          </NavLink>
          <NavLink to="/favorites" className="site-nav-link">
            <HeartIcon size={17} />
            <span>Favorites</span>
            {favorites.length > 0 && (
              <span className="nav-badge">{favorites.length}</span>
            )}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
