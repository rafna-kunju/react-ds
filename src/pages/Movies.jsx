import Navbar from "../components/Navbar";
import MediaCard from "../components/MediaCard";
import useMovies from "../hooks/useMovies";
import "./catalog.css";

function Movies() {
  const { movies, loading, error } = useMovies();

  return (
    <div className="catalog-page">
      <Navbar />

      <main className="catalog-main">
        <div className="catalog-header">
          <div>
            <h1 className="catalog-title">Movies</h1>
            <p className="catalog-subtitle">
              Click any movie to view full details
            </p>
          </div>
          {!loading && !error && (
            <span className="catalog-count">
              {movies.length} {movies.length === 1 ? "Title" : "Titles"}
            </span>
          )}
        </div>

        {loading && (
          <div className="catalog-status">
            <div className="catalog-spinner" />
            <p>Loading movies...</p>
          </div>
        )}

        {!loading && error && (
          <div className="catalog-status">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="catalog-status">
            <p>No movies found.</p>
          </div>
        )}

        {!loading && !error && movies.length > 0 && (
          <div className="catalog-grid">
            {movies.map((movie) => (
              <MediaCard
                key={movie._id || movie.id || movie.name}
                movie={movie}
                showInfo
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Movies;
