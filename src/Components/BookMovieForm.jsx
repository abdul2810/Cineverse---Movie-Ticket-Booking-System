import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate, useLocation } from "react-router-dom";

const BookMovieForm = ({ isLoggedIn, user }) => {
  const { movieid } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});
  const [formData, setFormData] = useState({
    cusname: "",
    mobilenumber: "",
    bookdate: "",
    showdate: "",
  });

  const [theatreName, setTheatreName] = useState("");
  const [showTime, setShowTime] = useState("");
  const [selectedSeats, setSelectedSeats] = useState([]);
  const showId = location.state?.showId;

  useEffect(() => {
    axios.get(`http://localhost:8090/api/movies/${movieid}`)
      .then(res => setMovie(res.data))
      .catch(() => alert("Failed to load movie"));

    const today = new Date().toISOString().slice(0, 10);
    setFormData(prev => ({
      ...prev,
      bookdate: today,
      showdate: location.state?.showDate || today,
    }));

    setSelectedSeats(location.state?.selectedSeats || []);

    if (showId) {
      axios.get(`http://localhost:8090/api/shows/by-id`, { params: { showId } })
        .then(res => {
          setTheatreName(res.data.theatreName);
          setShowTime(res.data.showTime);
          setFormData(prev => ({ ...prev, showdate: res.data.showDate }));
        })
        .catch(err => console.error("Error fetching show details", err));
    }
  }, [movieid, location.state, showId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user?.email) {
      alert("You must be logged in to book a ticket.");
      return;
    }

    if (selectedSeats.length === 0) {
      alert("No seats selected.");
      return;
    }

    // ✅ Redirect to Payment Page instead of direct booking
    navigate(`/payment/${movie.movieid}`, {
      state: {
        movie,
        cusname: formData.cusname,
        mobilenumber: formData.mobilenumber,
        bookdate: formData.bookdate,
        showdate: formData.showdate,
        showtime: showTime,
        theatre: theatreName,
        seats: selectedSeats,
        useremail: user.email,
        showId: showId
      }
    });
  };

  if (!movie.moviename) return <div className="mt-5 text-center">Loading...</div>;

  return (
    <div className="row justify-content-center mt-5">
      <div className="col-md-6">
        <div className="card shadow-lg p-4">
          <h4>Book Ticket for <b>{movie.moviename}</b></h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Customer Name</label>
              <input type="text" name="cusname" className="form-control"
                value={formData.cusname} onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile Number</label>
              <input type="text" name="mobilenumber" className="form-control"
                value={formData.mobilenumber} onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Show Date</label>
              <input type="date" name="showdate" className="form-control"
                value={formData.showdate} onChange={handleChange} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Selected Seats</label>
              <input type="text" className="form-control"
                value={selectedSeats.join(", ")} disabled />
            </div>

            <div className="mb-3">
              <label className="form-label">Theatre</label>
              <input type="text" className="form-control" value={theatreName} disabled />
            </div>

            <div className="mb-3">
              <label className="form-label">Show Time</label>
              <input type="text" className="form-control" value={showTime} disabled />
            </div>

            <button className="btn btn-success w-100" type="submit">
              Book Movie Here
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookMovieForm;
