import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const UpdateMovie = () => {
  const { movieid } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    moviename: "",
    director: "",
    language: "Tamil",
    relesedate: "",
    poster: "",
    duration: "",
    synopsis: "",
  });

  const [cast, setCast] = useState([]);
  const [crew, setCrew] = useState([]);
  const [bookingEnabled, setBookingEnabled] = useState(true);

  // Fetch movie details by ID
  useEffect(() => {
    axios
      .get(`http://localhost:8090/api/movies/${movieid}`)
      .then((res) => {
        const movie = res.data;

        // Load booking toggle from localStorage
        const savedToggle = localStorage.getItem(
          `booking_enabled_${movie.moviename}`
        );
        setBookingEnabled(savedToggle !== "false");

        setFormData({
          moviename: movie.moviename,
          director: movie.director,
          language: movie.language,
          relesedate: movie.relesedate,
          poster: movie.poster || "",
          duration: movie.duration || "",
          synopsis: movie.synopsis || "",
        });

        // Parse cast & crew JSON
        setCast(movie.cast ? JSON.parse(movie.cast) : []);
        setCrew(movie.crew ? JSON.parse(movie.crew) : []);
      })
      .catch(() => alert("Failed to load movie"));
  }, [movieid]);

  // Handle text field changes
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle dynamic cast input change
  const handleCastChange = (index, field, value) => {
    const updated = [...cast];
    updated[index][field] = value;
    setCast(updated);
  };

  // Handle dynamic crew input change
  const handleCrewChange = (index, field, value) => {
    const updated = [...crew];
    updated[index][field] = value;
    setCrew(updated);
  };

  const addCast = () =>
    setCast([...cast, { image: "", realName: "", character: "" }]);

  const removeCast = (index) =>
    setCast(cast.filter((_, i) => i !== index));

  const addCrew = () =>
    setCrew([...crew, { image: "", role: "", name: "" }]);

  const removeCrew = (index) =>
    setCrew(crew.filter((_, i) => i !== index));

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8090/api/movies/update", {
        movieid: parseInt(movieid),
        ...formData,
        cast: JSON.stringify(cast),
        crew: JSON.stringify(crew),
      });

      // Store booking toggle in localStorage
      localStorage.setItem(
        `booking_enabled_${formData.moviename}`,
        bookingEnabled.toString()
      );

      alert("Movie updated successfully!");
      navigate("/admin/movies");
    } catch (err) {
      console.error("Update failed:", err);
      alert("Failed to update movie.");
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-8">
        <div className="card shadow-lg p-4">
          <h4>Update Movie</h4>

          <form onSubmit={handleSubmit}>
            {/* Movie Name */}
            <div className="mb-3">
              <label className="form-label">Movie Name</label>
              <input
                type="text"
                name="moviename"
                className="form-control"
                value={formData.moviename}
                onChange={handleChange}
                required
              />
            </div>

            {/* Director */}
            <div className="mb-3">
              <label className="form-label">Director Name</label>
              <input
                type="text"
                name="director"
                className="form-control"
                value={formData.director}
                onChange={handleChange}
                required
              />
            </div>

            {/* Language */}
            <div className="mb-3">
              <label className="form-label">Language</label>
              <select
                name="language"
                className="form-select"
                value={formData.language}
                onChange={handleChange}
              >
                <option value="Tamil">Tamil</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>

            {/* Release Date */}
            <div className="mb-3">
              <label className="form-label">Release Date</label>
              <input
                type="date"
                name="relesedate"
                className="form-control"
                value={formData.relesedate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Poster URL */}
            <div className="mb-3">
              <label className="form-label">Poster Image URL</label>
              <input
                type="text"
                name="poster"
                className="form-control"
                placeholder="https://example.com/poster.jpg"
                value={formData.poster}
                onChange={handleChange}
              />
              {formData.poster && (
                <div className="text-center mt-2">
                  <img
                    src={formData.poster}
                    alt="Poster Preview"
                    style={{
                      width: "80%",
                      maxHeight: "300px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />
                </div>
              )}
            </div>

            {/* Duration */}
            <div className="mb-3">
              <label className="form-label">Duration</label>
              <input
                type="text"
                name="duration"
                className="form-control"
                placeholder="e.g. 2h 30m"
                value={formData.duration}
                onChange={handleChange}
              />
            </div>

            {/* Synopsis */}
            <div className="mb-3">
              <label className="form-label">Synopsis</label>
              <textarea
                name="synopsis"
                className="form-control"
                rows="3"
                value={formData.synopsis}
                onChange={handleChange}
              ></textarea>
            </div>

            {/* Cast Section */}
            <h5 className="mt-4">Cast</h5>
            {cast.map((c, index) => (
              <div key={index} className="border p-3 mb-2 rounded">
                <input
                  type="text"
                  placeholder="Image URL"
                  className="form-control mb-2"
                  value={c.image}
                  onChange={(e) =>
                    handleCastChange(index, "image", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Actor Name"
                  className="form-control mb-2"
                  value={c.realName}
                  onChange={(e) =>
                    handleCastChange(index, "realName", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Character"
                  className="form-control mb-2"
                  value={c.character}
                  onChange={(e) =>
                    handleCastChange(index, "character", e.target.value)
                  }
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeCast(index)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-primary btn-sm mb-3"
              onClick={addCast}
            >
              + Add Cast
            </button>

            {/* Crew Section */}
            <h5 className="mt-4">Crew</h5>
            {crew.map((c, index) => (
              <div key={index} className="border p-3 mb-2 rounded">
                <input
                  type="text"
                  placeholder="Image URL"
                  className="form-control mb-2"
                  value={c.image}
                  onChange={(e) =>
                    handleCrewChange(index, "image", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Role (e.g. Director)"
                  className="form-control mb-2"
                  value={c.role}
                  onChange={(e) =>
                    handleCrewChange(index, "role", e.target.value)
                  }
                />
                <input
                  type="text"
                  placeholder="Name"
                  className="form-control mb-2"
                  value={c.name}
                  onChange={(e) =>
                    handleCrewChange(index, "name", e.target.value)
                  }
                />
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => removeCrew(index)}
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-primary btn-sm mb-4"
              onClick={addCrew}
            >
              + Add Crew
            </button>

            {/* Booking Toggle */}
            <div className="form-check form-switch mb-4">
              <input
                type="checkbox"
                className="form-check-input"
                id="bookingToggle"
                checked={bookingEnabled}
                onChange={() => setBookingEnabled(!bookingEnabled)}
              />
              <label className="form-check-label" htmlFor="bookingToggle">
                Start Booking
              </label>
            </div>

            <button className="btn btn-success w-100">Update Movie</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateMovie;
