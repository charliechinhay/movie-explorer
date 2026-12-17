import { StarIcon } from "../Icons.jsx";
import "./RenderStar.css";

function RenderStar({ rating = 0, maxRating = 10 }) {
  const safeRating = Number(rating) || 0;
  const stars = Math.min(Math.max((safeRating / maxRating) * 5, 0), 5);
  const fullStars = Math.floor(stars);
  const hasHalfStar = stars % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div
      className="star-rating"
      aria-label={`Rating ${safeRating.toFixed(1)} out of ${maxRating}`}
    >
      {Array.from({ length: fullStars }, (_, i) => (
        <StarIcon key={`full-${i}`} size={16} filled className="star full" />
      ))}
      {hasHalfStar && (
        <span className="star-half">
          <StarIcon size={16} className="star empty" />
          <span className="star-half-fill">
            <StarIcon size={16} filled className="star full" />
          </span>
        </span>
      )}
      {Array.from({ length: emptyStars }, (_, i) => (
        <StarIcon key={`empty-${i}`} size={16} className="star empty" />
      ))}
      <span className="rating-number">{safeRating.toFixed(1)}</span>
    </div>
  );
}

export default RenderStar;
