import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./movies.css";
import plusicon from "../assets/add-circle-line.svg";
import thumb from "../assets/thumb-up-line.svg";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import useMovies from "../hooks/useMovies";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loadedId, setLoadedId] = useState(null);
  const { movies } = useMovies();
  const loading = loadedId !== id;

  useEffect(() => {
    // Fetch only the selected movie details from MongoDB by ID
    axios
      .get(`http://localhost:5000/movies/${id}`)
      .then((res) => setMovie(res.data))
      .catch((err) => {
        console.error("Error loading movie:", err);
        setMovie(null);
      })
      .finally(() => setLoadedId(id));
  }, [id]);

  if (loading) {
    return (
      <div className="details-layout">
        <Navbar />
        <div className="m-section">
          <p className="m-status">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="details-layout">
        <Navbar />
        <div className="m-section">
          <button
            type="button"
            className="m-back-btn"
            onClick={() => navigate("/movies")}
          >
            ← Back to Movies
          </button>
          <p className="m-status">Movie not found.</p>
        </div>
      </div>
    );
  }

  const coverImg =
    movie.cover && movie.cover !== "nil" ? movie.cover : movie.poster;

  return (
    <div className="details-layout">
      <Navbar />

      <div className="m-section">
        <div
          className="m-hero"
          style={{
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,1.0), rgba(0,0,0,0.25)), url(${coverImg})`,
          }}
        >
          <button
            type="button"
            className="m-back-btn"
            onClick={() => navigate("/movies")}
          >
            ← Back to Movies
          </button>

          <div className="m-hero-info">
            <img
              src={movie.poster || coverImg}
              alt={movie.name}
              className="m-poster"
            />
            <div>
              <h1 className="m-title">{movie.name}</h1>
              {(movie.year || movie.rating) && (
                <p className="m-meta">
                  {[movie.year, movie.rating && `★ ${movie.rating}`]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
              )}
            </div>
          </div>

          <div className="m-hero-button">
            <button
              type="button"
              className="play"
              onClick={() => {
                if (movie.video) window.open(movie.video, "_blank");
              }}
            >
              Play
            </button>
            <div className="special">
              <button type="button" aria-label="Add to Playlist">
                <img src={plusicon} alt="Add" />
              </button>
              <button type="button" aria-label="Like">
                <img src={thumb} alt="Like" />
              </button>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="side1">
            <p>{movie.desc}</p>
          </div>
          <div className="side2">
            <div className="cast">
              <h1>Cast:</h1>
              <p>{movie.cast}</p>
            </div>
            <div className="genre">
              <h1>Genre:</h1>
              <p>{movie.genre}</p>
            </div>
          </div>
        </div>

        <MovieCard movies={movies} />
      </div>
    </div>
  );
}

export default MovieDetails;
