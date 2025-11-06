import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const MoviesAdminList = () => {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8090/api/movies")
      .then((res) => setMovies(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this movie?")) {
      await axios.delete(`http://localhost:8090/api/movies/${id}`);
      setMovies(movies.filter((m) => m.movieid !== id));
    }
  };

  return (
    <div className="mt-5 container">
      <h3 className="mb-4">🎬 Admin - All Movies</h3>
      <div className="table-responsive">
        <table className="table table-bordered table-hover table-striped">
          <thead className="table-dark">
            <tr>
              <th>Movie Name</th>
              <th>Director</th>
              <th>Release Date</th>
              <th>Language</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {movies.map((movie) => (
              <tr key={movie.movieid}>
                <td>{movie.moviename}</td>
                <td>{movie.director}</td>
                <td>{movie.relesedate}</td>
                <td>{movie.language}</td>
                <td>
                  <button
                    className="btn btn-warning btn-sm me-2"
                    onClick={() => navigate(`/update-movie/${movie.movieid}`)}
                  >
                    ✏️ Update
                  </button>
                  <button
                    className="btn btn-danger btn-sm me-2"
                    onClick={() => handleDelete(movie.movieid)}
                  >
                    🗑 Delete
                  </button>
                  <button
                    className="btn btn-info btn-sm"
                    onClick={() => navigate(`/add-showtime/${movie.movieid}`)}
                  >
                    🕒 Show Time
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Link to="/add-movie" className="btn btn-success">
        + Add New Movie
      </Link>
    </div>
  );
};

export default MoviesAdminList;
