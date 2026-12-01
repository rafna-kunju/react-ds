import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import MediaCard from "../components/MediaCard";
import useMovies from "../hooks/useMovies";
import "./catalog.css";

const STORAGE_KEY = "netflix_playlist";

// Helper to get a consistent ID for each movie item
function getMovieId(movie) {
  return movie._id || movie.id || movie.name;
}

function Playlist() {
  const { movies, loading, error } = useMovies();
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
  }, [savedIds]);

  const togglePlaylist = (movie) => {
    const id = getMovieId(movie);
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const savedMovies = movies.filter((m) => savedIds.includes(getMovieId(m)));

  return (
    <div className="catalog-page">
      <Navbar />

      <main className="catalog-main">
        <div className="catalog-header">
          <div>
            <h1 className="catalog-title">My Playlist</h1>
            <p className="catalog-subtitle">
              Save movies and shows to watch later
            </p>
          </div>
          {!loading && !error && (
            <span className="catalog-count">
              {savedMovies.length} Saved
            </span>
          )}
        </div>

        {loading && (
          <div className="catalog-status">
            <div className="catalog-spinner" />
            <p>Loading your playlist...</p>
          </div>
        )}

        {!loading && error && (
          <div className="catalog-status">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {savedMovies.length === 0 ? (
              <div className="catalog-status">
                <p>Your playlist is empty. Add titles below to save them here.</p>
              </div>
            ) : (
              <div className="catalog-grid">
                {savedMovies.map((movie) => (
                  <MediaCard
                    key={getMovieId(movie)}
                    movie={movie}
                    actionLabel="Remove"
                    onAction={togglePlaylist}
                  />
                ))}
              </div>
            )}

            <h2 className="catalog-section-heading">Add to Playlist</h2>
            <div className="catalog-grid">
              {movies.map((movie) => {
                const isAdded = savedIds.includes(getMovieId(movie));
                return (
                  <MediaCard
                    key={getMovieId(movie)}
                    movie={movie}
                    isAdded={isAdded}
                    actionLabel={isAdded ? "Added ✓" : "+ Add"}
                    onAction={togglePlaylist}
                  />
                );
              })}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Playlist;
