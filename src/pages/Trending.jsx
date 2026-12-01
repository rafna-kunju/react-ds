import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import MediaCard from "../components/MediaCard";
import useMovies from "../hooks/useMovies";
import "./catalog.css";

function Trending() {
  const { movies, loading, error } = useMovies();
  const navigate = useNavigate();
  const topTitle = movies[0];

  return (
    <div className="catalog-page">
      <Navbar />

      <main className="catalog-main">
        <div className="catalog-header">
          <div>
            <h1 className="catalog-title">Trending Now</h1>
            <p className="catalog-subtitle">
              Most watched movies and shows right now
            </p>
          </div>
        </div>

        {loading && (
          <div className="catalog-status">
            <div className="catalog-spinner" />
            <p>Loading trending titles...</p>
          </div>
        )}

        {!loading && error && (
          <div className="catalog-status">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="catalog-status">
            <p>No trending titles available.</p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <>
            {topTitle && (
              <div
                className="trending-hero"
                style={{
                  backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.3)), url(${
                    topTitle.cover && topTitle.cover !== "nil"
                      ? topTitle.cover
                      : topTitle.poster
                  })`,
                }}
              >
                <div className="trending-hero-content">
                  <span className="trending-tag">#1 Trending</span>
                  <h2 className="trending-hero-title">{topTitle.name}</h2>
                  {topTitle.desc && (
                    <p className="trending-hero-desc">{topTitle.desc}</p>
                  )}
                  <button
                    type="button"
                    className="trending-watch-btn"
                    onClick={() =>
                      navigate(`/movie/${topTitle._id || topTitle.id}`)
                    }
                  >
                    Watch Now
                  </button>
                </div>
              </div>
            )}

            <div className="catalog-grid">
              {movies.map((movie, index) => (
                <MediaCard
                  key={movie._id || movie.id || movie.name}
                  movie={movie}
                  badge={`#${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Trending;
