import React, { useState } from "react";
import axios from "axios";

const AddMovie = () => {
  const [formData, setFormData] = useState({
    mname: "",
    director: "",
    lang: "Tamil",
    rdate: "",
    poster: "",
    duration: "",
    synopsis: "",
    cast: [{ image: "", realName: "", character: "" }],
    crew: [{ image: "", role: "", name: "" }]
  });

  const [message, setMessage] = useState("");
  const [bookingEnabled, setBookingEnabled] = useState(true);

  // ✅ Handle normal text input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle cast input
  const handleCastChange = (index, e) => {
    const newCast = [...formData.cast];
    newCast[index][e.target.name] = e.target.value;
    setFormData({ ...formData, cast: newCast });
  };

  const addCastField = () => {
    setFormData({
      ...formData,
      cast: [...formData.cast, { image: "", realName: "", character: "" }]
    });
  };

  // ✅ Handle crew input
  const handleCrewChange = (index, e) => {
    const newCrew = [...formData.crew];
    newCrew[index][e.target.name] = e.target.value;
    setFormData({ ...formData, crew: newCrew });
  };

  const addCrewField = () => {
    setFormData({
      ...formData,
      crew: [...formData.crew, { image: "", role: "", name: "" }]
    });
  };

  // ✅ Submit movie data
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8090/api/movies", {
        moviename: formData.mname,
        director: formData.director,
        language: formData.lang,
        relesedate: formData.rdate,
        poster: formData.poster,
        duration: formData.duration,
        synopsis: formData.synopsis,
        cast: JSON.stringify(formData.cast),
        crew: JSON.stringify(formData.crew),
      });

      localStorage.setItem(
        `booking_enabled_${formData.mname}`,
        bookingEnabled.toString()
      );

      setMessage("Movie added successfully! ✅");

      // reset form
      setFormData({
        mname: "",
        director: "",
        lang: "Tamil",
        rdate: "",
        poster: "",
        duration: "",
        synopsis: "",
        cast: [{ image: "", realName: "", character: "" }],
        crew: [{ image: "", role: "", name: "" }]
      });
      setBookingEnabled(true);
    } catch (err) {
      console.error("Error adding movie:", err);
      setMessage("❌ Failed to add movie. Please try again.");
    }
  };

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-8">
        <div className="card shadow-lg p-4">
          <h4 className="mb-3">🎬 Add New Movie</h4>

          {message && <div className="alert alert-info">{message}</div>}

          <form onSubmit={handleSubmit}>
            {/* Movie Basic Info */}
            <div className="mb-3">
              <label className="form-label">Movie Name</label>
              <input
                type="text"
                name="mname"
                className="form-control"
                value={formData.mname}
                onChange={handleChange}
                required
              />
            </div>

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

            <div className="mb-3">
              <label className="form-label">Language</label>
              <select
                name="lang"
                className="form-select"
                value={formData.lang}
                onChange={handleChange}
              >
                <option value="Tamil">Tamil</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Release Date</label>
              <input
                type="date"
                name="rdate"
                className="form-control"
                value={formData.rdate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Poster Image URL</label>
              <input
                type="text"
                name="poster"
                className="form-control"
                placeholder="https://example.com/image.jpg"
                value={formData.poster}
                onChange={handleChange}
              />
            </div>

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
            <h5>🎭 Cast</h5>
            {formData.cast.map((c, index) => (
              <div key={index} className="row mb-2">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="image"
                    className="form-control"
                    placeholder="Image URL"
                    value={c.image}
                    onChange={(e) => handleCastChange(index, e)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="text"
                    name="realName"
                    className="form-control"
                    placeholder="Actor Name"
                    value={c.realName}
                    onChange={(e) => handleCastChange(index, e)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="text"
                    name="character"
                    className="form-control"
                    placeholder="Character Name"
                    value={c.character}
                    onChange={(e) => handleCastChange(index, e)}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary mb-3"
              onClick={addCastField}
            >
              ➕ Add Cast
            </button>

            {/* Crew Section */}
            <h5>🎬 Crew</h5>
            {formData.crew.map((cr, index) => (
              <div key={index} className="row mb-2">
                <div className="col-md-3">
                  <input
                    type="text"
                    name="image"
                    className="form-control"
                    placeholder="Image URL"
                    value={cr.image}
                    onChange={(e) => handleCrewChange(index, e)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="text"
                    name="role"
                    className="form-control"
                    placeholder="Role (Director/Producer)"
                    value={cr.role}
                    onChange={(e) => handleCrewChange(index, e)}
                  />
                </div>
                <div className="col-md-3">
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Name"
                    value={cr.name}
                    onChange={(e) => handleCrewChange(index, e)}
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              className="btn btn-sm btn-outline-secondary mb-3"
              onClick={addCrewField}
            >
              ➕ Add Crew
            </button>

            {/* Booking Toggle */}
            <div className="form-check form-switch mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                id="bookingToggle"
                checked={bookingEnabled}
                onChange={() => setBookingEnabled(!bookingEnabled)}
              />
              <label className="form-check-label" htmlFor="bookingToggle">
                Start Booking
              </label>
            </div>

            <button className="btn btn-primary w-100" type="submit">
              ➕ Add Movie
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMovie;
