import { useNavigate } from "react-router-dom";

// Reusable poster card for Movies, TV Shows, Trending, and Playlist pages
function MediaCard({ movie, badge, actionLabel, onAction, isAdded, showInfo }) {
  const navigate = useNavigate();

  const openDetails = () => {
    navigate(`/movie/${movie._id || movie.id}`);
  };

  return (
    <div className="catalog-card">
      <button type="button" className="catalog-card-link" onClick={openDetails}>
        <div className="catalog-poster-wrap">
          {badge && <span className="catalog-badge">{badge}</span>}
          <img
            src={movie.poster || movie.cover}
            alt={movie.name || "Movie poster"}
            className="catalog-poster"
            loading="lazy"
          />
        </div>
        <h2 className="catalog-card-title">{movie.name}</h2>
        {movie.genre && <p className="catalog-card-genre">{movie.genre}</p>}
        {showInfo && (movie.year || movie.rating) && (
          <p className="catalog-card-meta">
            {[movie.year, movie.rating && `★ ${movie.rating}`]
              .filter(Boolean)
              .join(" • ")}
          </p>
        )}
        {showInfo && movie.desc && (
          <p className="catalog-card-desc">{movie.desc}</p>
        )}
      </button>

      {actionLabel && onAction && (
        <button
          type="button"
          className={isAdded ? "catalog-action-btn added" : "catalog-action-btn"}
          onClick={() => onAction(movie)}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default MediaCard;
