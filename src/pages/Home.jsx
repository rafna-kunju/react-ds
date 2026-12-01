import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "lucide-react";
import MovieCard from "../components/MovieCard";
import Navbar from "../components/Navbar";
import "./home.css";

function Home() {
  const [movies, setMovies] = useState([]);
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/movies")
      .then((response) => setMovies(response.data))
      .catch((error) => console.log(error));
  }, []);

  const slides = movies.slice(0, 6);

  // Auto-advance carousel every 5 seconds
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const activeMovie = slides[current];
  const bgImage =
    activeMovie?.cover && activeMovie.cover !== "nil"
      ? activeMovie.cover
      : activeMovie?.poster;

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const actionMovies = movies.filter((m) =>
    (m.genre || "").toLowerCase().includes("action")
  );

  return (
    <div className="netflix">
      <Navbar />

      <div className="main">
        {activeMovie ? (
          <div
            className="hero-carousel"
            style={{
              backgroundImage: `linear-gradient(to top right, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.35)), url(${bgImage})`,
            }}
          >
            <div className="hero-content">
              <span className="hero-tag">Featured</span>
              <h1 className="hero-title">{activeMovie.name}</h1>
              <p className="hero-meta">
                {[
                  activeMovie.genre,
                  activeMovie.year,
                  activeMovie.rating && `★ ${activeMovie.rating}`,
                ]
                  .filter(Boolean)
                  .join(" • ")}
              </p>
              {activeMovie.desc && (
                <p className="hero-desc">{activeMovie.desc}</p>
              )}

              <div className="hero-button">
                <button
                  type="button"
                  className="b1"
                  onClick={() => {
                    if (activeMovie.video) {
                      window.open(activeMovie.video, "_blank");
                    }
                  }}
                >
                  Play
                </button>
                <button
                  type="button"
                  className="b2"
                  onClick={() =>
                    navigate(`/movie/${activeMovie._id || activeMovie.id}`)
                  }
                >
                  More Info
                </button>
              </div>
            </div>

            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  className="carousel-arrow left"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  className="carousel-arrow right"
                  onClick={nextSlide}
                  aria-label="Next slide"
                >
                  <ChevronRight size={24} />
                </button>

                <div className="carousel-dots">
                  {slides.map((item, idx) => (
                    <button
                      key={item._id || item.id || item.name}
                      type="button"
                      className={idx === current ? "dot active" : "dot"}
                      onClick={() => setCurrent(idx)}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="hero-loading">Loading featured movies...</div>
        )}

        <MovieCard title="Trending Now" movies={movies} />
        {actionMovies.length > 0 && (
          <MovieCard title="Action & Thriller" movies={actionMovies} />
        )}
      </div>
    </div>
  );
}

export default Home;
