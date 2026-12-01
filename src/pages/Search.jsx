import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import searchIcon from "../assets/magnifying-glass.svg";
import Navbar from "../components/Navbar";
import "./search.css";

function Search() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get("http://localhost:5000/movies");
        setMovies(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setError("Unable to load movies right now. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const trimmedQuery = searchTerm.trim().toLowerCase();

  const filteredMovies = movies.filter((movie) =>
    (movie.name || "").toLowerCase().includes(trimmedQuery)
  );

  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie._id || movie.id}`);
  };

  return (
    <div className="search-netflix">
      <Navbar />

      <main className="search-main">
        <div className="search-top-bar">
          <div className="search-input-box">
            <img src={searchIcon} alt="Search icon" className="search-input-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search movies and shows..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search movies and shows"
              autoFocus
            />
            {searchTerm && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>
        </div>

        <section className="search-results-section">
          <div className="search-title-row">
            <h1 className="search-mltitle">
              {trimmedQuery
                ? `Search Results for "${searchTerm.trim()}"`
                : "All Movies"}
            </h1>
            {!loading && !error && (
              <span className="search-result-count">
                {filteredMovies.length}{" "}
                {filteredMovies.length === 1 ? "Title" : "Titles"}
              </span>
            )}
          </div>

          {loading && (
            <div className="search-loading" role="status" aria-live="polite">
              <div className="search-spinner" />
              <p>Loading movies...</p>
            </div>
          )}

          {!loading && error && (
            <div className="search-empty" role="alert">
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && filteredMovies.length === 0 && (
            <div className="search-empty">
              <p className="search-empty-text">No movies found</p>
              {trimmedQuery && (
                <button
                  type="button"
                  className="search-reset-btn"
                  onClick={() => setSearchTerm("")}
                >
                  Clear Search
                </button>
              )}
            </div>
          )}

          {!loading && !error && filteredMovies.length > 0 && (
            <div className="search-grid">
              {filteredMovies.map((movie) => (
                <button
                  type="button"
                  key={movie._id || movie.id || movie.name}
                  className="search-movie-card"
                  onClick={() => handleMovieClick(movie)}
                >
                  <div className="search-poster-wrap">
                    <img
                      src={movie.poster || movie.cover}
                      alt={movie.name || "Movie poster"}
                      className="search-poster"
                      loading="lazy"
                    />
                  </div>
                  <div className="search-movie-meta">
                    <h2 className="search-movie-name">{movie.name}</h2>
                    {movie.genre && (
                      <p className="search-movie-genre">{movie.genre}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Search;
