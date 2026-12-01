import { useEffect, useState } from "react";
import axios from "axios";

// Fetches movies once from the existing Express + MongoDB Atlas API
function useMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await axios.get("http://localhost:5000/movies");
        setMovies(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        console.error("Error fetching movies:", err);
        setError("Unable to load titles right now. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, []);

  return { movies, loading, error };
}

export default useMovies;
