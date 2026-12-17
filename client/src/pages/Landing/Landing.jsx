import { useNavigate } from "react-router-dom";
import {
  SearchIcon,
  FlameIcon,
  HeartIcon,
  StarIcon,
  ArrowRightIcon,
} from "../../components/Icons.jsx";
import "./Landing.css";

const iconProps = { size: 22, strokeWidth: 1.5 };

const features = [
  {
    icon: <SearchIcon {...iconProps} />,
    label: "Search",
    desc: "Milioni di film",
  },
  {
    icon: <FlameIcon {...iconProps} />,
    label: "Trending",
    desc: "Aggiornato ogni giorno",
  },
  {
    icon: <HeartIcon {...iconProps} />,
    label: "Favorites",
    desc: "Salva i tuoi preferiti",
  },
  {
    icon: <StarIcon {...iconProps} />,
    label: "Ratings",
    desc: "Voti e recensioni",
  },
];

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-hero">
        <p className="eyebrow landing-eyebrow">Your cinema, reimagined</p>
        <h1 className="landing-title">Movie Explorer</h1>
        <p className="landing-description">
          Discover movies, explore details, and manage your favorites all in one
          place. Start your cinematic journey now.
        </p>
        <button
          className="btn-pill btn-pill-primary landing-button"
          onClick={() => navigate("/home")}
        >
          Get Started
          <ArrowRightIcon size={18} />
        </button>
      </div>

      <div className="landing-features">
        {features.map(({ icon, label, desc }) => (
          <div key={label} className="feature-card">
            <span className="feature-icon">{icon}</span>
            <span className="feature-label">{label}</span>
            <span className="feature-desc">{desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Landing;
