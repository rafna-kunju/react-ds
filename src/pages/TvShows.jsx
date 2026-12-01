import { useState } from "react";
import Navbar from "../components/Navbar";
import MediaCard from "../components/MediaCard";
import useMovies from "../hooks/useMovies";
import "./catalog.css";

function TvShows() {
  const { movies, loading, error } = useMovies();
  const [selectedGenre, setSelectedGenre] = useState("All");

  // Build unique genre filter list from fetched titles
  const genres = ["All", ...new Set(movies.map((m) => m.genre).filter(Boolean))];

  const filteredShows =
    selectedGenre === "All"
      ? movies
      : movies.filter((m) => m.genre === selectedGenre);

  return (
    <div className="catalog-page">
      <Navbar />

      <main className="catalog-main">
        <div className="catalog-header">
          <div>
            <h1 className="catalog-title">TV Shows</h1>
            <p className="catalog-subtitle">
              Browse series and dramas by genre
            </p>
          </div>
          {!loading && !error && (
            <span className="catalog-count">
              {filteredShows.length}{" "}
              {filteredShows.length === 1 ? "Title" : "Titles"}
            </span>
          )}
        </div>

        {!loading && !error && genres.length > 1 && (
          <div className="catalog-filters">
            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                className={
                  selectedGenre === genre
                    ? "catalog-filter-btn active"
                    : "catalog-filter-btn"
                }
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="catalog-status">
            <div className="catalog-spinner" />
            <p>Loading TV shows...</p>
          </div>
        )}

        {!loading && error && (
          <div className="catalog-status">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && filteredShows.length === 0 && (
          <div className="catalog-status">
            <p>No TV shows found.</p>
          </div>
        )}

        {!loading && !error && filteredShows.length > 0 && (
          <div className="catalog-grid">
            {filteredShows.map((show) => (
              <MediaCard
                key={show._id || show.id || show.name}
                movie={show}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default TvShows;
