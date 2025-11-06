import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const PaymentPage = () => {
  const { movieid } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiOption, setUpiOption] = useState("");

  // Booking data from BookMovieForm
  const bookingData = location.state;

  useEffect(() => {
    axios
      .get(`http://localhost:8090/api/movies/${movieid}`)
      .then((res) => setMovie(res.data))
      .catch((err) => console.error("Error fetching movie:", err));
  }, [movieid]);

  const handlePayment = async () => {
    try {
      // ✅ Call backend to confirm booking
      const res = await axios.post("http://localhost:8090/api/booking", {
        movieid: movie.movieid,
        moviename: movie.moviename,
        cusname: bookingData.cusname,
        mobilenumber: bookingData.mobilenumber,
        numberofticket: bookingData.seats.length,
        seatnumbers: bookingData.seats.join(", "),
        bookdate: bookingData.bookdate,
        showdate: bookingData.showdate,
        showtime: bookingData.showtime,
        theatre: bookingData.theatre,
        useremail: bookingData.useremail,
        showId: bookingData.showId,
      });

      // ✅ Redirect to Booking Success page with bookingid
      navigate(`/booking-success/${res.data.bookingid}`);
    } catch (err) {
      console.error("Payment failed:", err);
      alert("Payment failed. Please try again.");
    }
  };

  if (!movie) return <div>Loading...</div>;

  return (
    <div className="container mt-5">
      <div className="row">
        {/* Left side - Movie Poster */}
        <div className="col-md-4">
          <img
            src={movie.poster}
            alt={movie.moviename}
            className="img-fluid shadow"
            style={{ borderRadius: "8px" }}
          />
        </div>

        {/* Right side - Movie Details + Payment */}
        <div className="col-md-8">
          <h3>{movie.moviename}</h3>
          <p><b>Director:</b> {movie.director}</p>
          <p><b>Language:</b> {movie.language}</p>
          <p><b>Show Date:</b> {bookingData?.showdate}</p>
          <p><b>Show Time:</b> {bookingData?.showtime}</p>
          <p><b>Seats:</b> {bookingData?.seats?.join(", ")}</p>

          <h5 className="mt-4">Choose Payment Method</h5>
          <div>
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => setPaymentMethod("card")}
            >
              Debit / Credit Card
            </button>
            <button
              className="btn btn-outline-success"
              onClick={() => setPaymentMethod("upi")}
            >
              UPI
            </button>
          </div>

          {paymentMethod === "card" && (
            <div className="mt-3">
              <input type="text" className="form-control mb-2" placeholder="Card Number" />
              <input type="password" className="form-control mb-2" placeholder="CVV" />
              <button className="btn btn-primary" onClick={handlePayment}>
                Book Ticket
              </button>
            </div>
          )}

          {paymentMethod === "upi" && (
            <div className="mt-3">
              <div className="mb-2">
                <button
                  className={`btn me-2 ${upiOption === "gpay" ? "btn-info" : "btn-outline-dark"}`}
                  onClick={() => setUpiOption("gpay")}
                >
                  GPay
                </button>
                <button
                  className={`btn me-2 ${upiOption === "phonepe" ? "btn-info" : "btn-outline-dark"}`}
                  onClick={() => setUpiOption("phonepe")}
                >
                  PhonePe
                </button>
                <button
                  className={`btn ${upiOption === "paytm" ? "btn-info" : "btn-outline-dark"}`}
                  onClick={() => setUpiOption("paytm")}
                >
                  PayTM
                </button>
              </div>
              {upiOption && (
                <>
                  <input type="text" className="form-control mb-2" placeholder="Enter UPI ID" />
                  <button className="btn btn-success" onClick={handlePayment}>
                    Book Ticket
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
