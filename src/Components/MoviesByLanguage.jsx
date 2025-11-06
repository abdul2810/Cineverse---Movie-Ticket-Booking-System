import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const MoviesByLanguage = ({
  isLoggedIn,
  setShowAuthModal,
  setAuthModalTab,
  setRedirectAfterLogin,
}) => {
  const { lang } = useParams();
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8090/api/movies/lang/${lang}`)
      .then((res) => setMovies(res.data))
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
        setMovies([]);
      });
  }, [lang]);

  const handleBookClick = (movieid) => {
    if (isLoggedIn) {
      // ✅ Option 1: Go to theatre/showtime selection
      navigate(`/movie/${movieid}/theatres`);

      // ❌ Option 2 (direct booking form):
      // navigate(`/book/${movieid}`);
    } else {
      setRedirectAfterLogin(`/movie/${movieid}/theatres`);
      setAuthModalTab("login");
      setShowAuthModal(true);
    }
  };

  // ✅ Check if booking is enabled for a movie
  const isBookingEnabled = (movie) =>
    localStorage.getItem(`booking_enabled_${movie.moviename}`) !== "false";

  return (
    <div className="container mt-5">
      <h3>
        Movies in <b>{lang}</b>
      </h3>
      <div className="row row-cols-1 row-cols-md-3 g-4 mt-3">
        {movies.length === 0 ? (
          <div className="col-12 text-secondary">
            No movies available in this language.
          </div>
        ) : (
          movies.map((movie) => (
            <div className="col" key={movie.movieid}>
              <div className="card h-100 shadow-lg">
                <img
                  src={
                    movie.poster ||
                    `https://via.placeholder.com/400x250.png?text=${movie.moviename}`
                  }
                  alt={movie.moviename}
                  className="card-img-top"
                  style={{ height: "350px", width: "100%", objectPosition: "top", objectFit: "contain" }}
                />
                <div className="card-body d-flex flex-column justify-content-between text-center">
                  <div>
                    <h5 className="card-title mb-1">{movie.moviename}</h5>
                    <small className="text-muted">{movie.director}</small>
                    <br />
                    <small className="text-muted">{movie.relesedate}</small>
                    <br />
                    <span className="badge bg-info my-2">{movie.language}</span>
                  </div>

                  <button
                    className="btn btn-danger mt-3 w-100"
                    onClick={() => handleBookClick(movie.movieid)}
                    disabled={!isBookingEnabled(movie)} // ✅ Disable if booking is off
                  >
                    Book Ticket 🎟️
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MoviesByLanguage;
