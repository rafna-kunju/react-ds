import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./moviecard.css";

function MovieCard({ movies = [], title = "Trending" }) {
  const navigate = useNavigate();
  const listRef = useRef(null);

  const scrollRow = (offset) => {
    listRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div className="mrow">
      <div className="mrow-header">
        <h2 className="mltitle">{title}</h2>
        <div className="mrow-controls">
          <button
            type="button"
            className="mrow-btn"
            onClick={() => scrollRow(-400)}
            aria-label={`Scroll ${title} left`}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="mrow-btn"
            onClick={() => scrollRow(400)}
            aria-label={`Scroll ${title} right`}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="mlist" ref={listRef}>
        {movies.map((item) => (
          <img
            key={item._id || item.id || item.name}
            src={item.poster || item.cover}
            alt={item.name || "Movie poster"}
            onClick={() => navigate(`/movie/${item._id || item.id}`)}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieCard;
