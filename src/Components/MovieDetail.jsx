import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const MovieDetail = () => {
  const { movieid } = useParams();   // ✅ match App.jsx param
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!movieid) return;

    axios
      .get(`http://localhost:8090/api/movies/${movieid}`)
      .then((res) => {
        setMovie(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch movie:", err);
        setLoading(false);
      });
  }, [movieid]);

  if (loading) {
    return <div className="text-center mt-5">Loading movie details...</div>;
  }

  if (!movie) {
    return <div className="text-center mt-5">Movie not found.</div>;
  }

  // ✅ Check if it's an upcoming movie
  const isUpcoming = new Date(movie.relesedate) > new Date();

  // ✅ Read booking toggle from localStorage using movie name
  let bookingEnabled = false;
  try {
    bookingEnabled =
      localStorage.getItem(`booking_enabled_${movie.moviename}`) === "true";
  } catch {}

  // ✅ Safe JSON parsing for cast and crew
  let cast = [];
  let crew = [];
  try {
    cast = movie.cast ? JSON.parse(movie.cast) : [];
  } catch (e) {
    console.warn("Invalid cast JSON:", movie.cast);
  }
  try {
    crew = movie.crew ? JSON.parse(movie.crew) : [];
  } catch (e) {
    console.warn("Invalid crew JSON:", movie.crew);
  }

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Poster */}
        <div className="col-md-4">
          <img
            src={
              movie.poster ||
              `https://via.placeholder.com/300x450.png?text=${movie.moviename}`
            }
            alt={movie.moviename}
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Movie Info */}
        <div className="col-md-8">
          <h2>{movie.moviename}</h2>
          <p><b>Director:</b> {movie.director}</p>
          <p><b>Language:</b> {movie.language}</p>
          <p><b>Release Date:</b> {movie.relesedate}</p>
          {movie.duration && <p><b>Duration:</b> {movie.duration}</p>}
          {movie.synopsis && <p><b>Synopsis:</b> {movie.synopsis}</p>}

          {/* ✅ Book Ticket button only if allowed */}
          {(!isUpcoming || bookingEnabled) && (
            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate(`/movie/${movie.movieid}/theatres`)}
            >
              🎟️ Book Tickets
            </button>
          )}
        </div>
      </div>

      {/* Cast Section */}
      {cast.length > 0 && (
        <div className="mt-5">
          <h4>Cast</h4>
          <div className="d-flex flex-wrap gap-3">
            {cast.map((c, i) => (
              <div key={i} className="text-center">
                <img
                  src={c.image || "https://via.placeholder.com/100x120"}
                  alt={c.realName}
                  className="rounded mb-2"
                  style={{ width: "100px", height: "120px", objectFit: "cover" }}
                />
                <p className="mb-0 fw-bold">{c.realName}</p>
                <p className="text-muted">
                  {c.character.split("/").map((part, i, arr) => (
                    <React.Fragment key={i}>
                      {part.trim()}
                      {i < arr.length - 1 && " /"}
                      {i < arr.length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Crew Section */}
      {crew.length > 0 && (
        <div className="mt-5">
          <h4>Crew</h4>
          <div className="d-flex flex-wrap gap-3">
            {crew.map((c, i) => (
              <div key={i} className="text-center">
                <img
                  src={c.image || "https://via.placeholder.com/100x120"}
                  alt={c.name}
                  className="rounded mb-2"
                  style={{ width: "100px", height: "120px", objectFit: "cover" }}
                />
                <p className="mb-0 fw-bold">{c.name}</p>
                <p className="text-muted">{c.role}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetail;
