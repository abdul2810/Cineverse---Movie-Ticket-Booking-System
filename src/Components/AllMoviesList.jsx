import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const AllMoviesList = ({
  isLoggedIn,
  setShowAuthModal,
  setAuthModalTab,
  setRedirectAfterLogin,
}) => {
  const [movies, setMovies] = useState([]);
  const [searchMovies, setSearchMovies] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  // Extract search term from URL
  const query = new URLSearchParams(location.search);
  const searchTerm = query.get("search") || "";

  useEffect(() => {
    axios.get("http://localhost:8090/api/movies").then((res) => {
      setMovies(res.data);
      setSearchMovies(res.data);
    });
  }, []);

  useEffect(() => {
    const query = new URLSearchParams(location.search);
    const searchTerm = query.get("search");
    if (searchTerm) {
      const filtered = movies.filter((movie) =>
        movie.moviename.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setSearchMovies(filtered);
    } else {
      setSearchMovies(movies);
    }
  }, [location.search, movies]);

  // Categorize by current date
  const today = new Date().toISOString().split("T")[0];

  const nowShowing = searchMovies.filter(
    (movie) => movie.relesedate <= today
  );

  const upcoming = searchMovies.filter(
    (movie) => movie.relesedate > today
  );

  // Render a movie card
  const renderMovieCard = (movie) => (
    <div
      key={movie.movieid}
      className="card me-3 flex-shrink-0 shadow"
      style={{ width: "220px", cursor: "pointer" }}
      onClick={() => navigate(`/movie/${movie.movieid}`)}  
    >
      <img
        src={
          movie.poster ||
          `https://via.placeholder.com/200x280.png?text=${movie.moviename}`
        }
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://via.placeholder.com/200x280.png?text=${movie.moviename}`;
        }}
        className="card-img-top"
        alt={movie.moviename}
        style={{ height: "280px", objectFit: "cover" }}
      />
      <div className="card-body text-center p-2">
        <h5 className="card-title mb-0">{movie.moviename}</h5>
      </div>
    </div>
  );

  return (
    <div className="mt-4">
      {/* SEARCH MODE */}
      {searchTerm ? (
        <>
          <h3 className="mb-3">Search Results for "{searchTerm}"</h3>
          {searchMovies.length === 0 ? (
            <div className="text-center text-muted mt-4">
              🔍 No movies found for <b>"{searchTerm}"</b>
            </div>
          ) : (
            <div className="d-flex flex-wrap gap-3">
              {searchMovies.map((movie) => renderMovieCard(movie))}
            </div>
          )}
        </>
      ) : (
        <>
          {/* NOW SHOWING SECTION */}
          <h3 className="mb-3">Now Showing</h3>
          {nowShowing.length === 0 && (
            <div className="text-muted mb-4">🎞️ No movies are currently showing.</div>
          )}
          <div className="d-flex overflow-auto mb-5">
            {nowShowing.map((movie) => renderMovieCard(movie))}
          </div>

          {/* UPCOMING MOVIES SECTION */}
          <h3 className="mb-3">Upcoming Movies</h3>
          {upcoming.length === 0 && (
            <div className="text-muted text-center w-100 mt-4">
              🚀 No upcoming movies found.
            </div>
          )}
          <div className="d-flex overflow-auto">
            {upcoming.map((movie) => renderMovieCard(movie))}
          </div>
        </>
      )}
    </div>
  );
};

export default AllMoviesList;
