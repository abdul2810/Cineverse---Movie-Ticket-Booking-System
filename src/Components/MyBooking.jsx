import React, { useEffect, useState } from "react";
import axios from "axios";

const MyBookings = ({ user }) => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!user) return;

    const fetchBookings = async () => {
      try {
        let res;
        if (user.userType === "admin") {
          // Admin → fetch all bookings
          res = await axios.get("http://localhost:8090/api/bookings/all");
        } else {
          // User → fetch only their bookings
          res = await axios.get(
            `http://localhost:8090/api/bookings?email=${user.email}`
          );
        }
        setBookings(res.data);
      } catch (err) {
        console.error("Failed to fetch bookings:", err);
      }
    };

    fetchBookings();
  }, [user]);

  const handleDelete = (bookingId) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;

    axios
      .delete(`http://localhost:8090/api/booking/${bookingId}`, {
        params: { email: user.email }, // ✅ pass email of logged-in user
      })
      .then(() => {
        setBookings((prevBookings) =>
          prevBookings.filter((booking) => booking.bookingid !== bookingId)
        );
      })
      .catch((error) => {
        console.error("Failed to delete booking:", error);
        if (error.response?.status === 403) {
          alert("❌ You are not allowed to delete this booking.");
        } else {
          alert("Failed to delete the booking. Please try again.");
        }
      });
  };

  // ✅ Check if logged-in user can delete a booking
  const canDelete = (ticket) => {
    if (!user) return false;

    if (user.userType === "admin") {
      // Admin can only delete THEIR OWN bookings
      return ticket.useremail === user.email;
    } else {
      // Normal user can only delete their own bookings
      return ticket.useremail === user.email;
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4">🎟️ My Bookings</h3>

      {bookings.length === 0 ? (
        <div>No bookings found.</div>
      ) : (
        <div className="row">
          {bookings.map((ticket) => (
            <div key={ticket.bookingid} className="col-md-4 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{ticket.moviename}</h5>
                  <p className="card-text">
                    <strong>Booking ID:</strong> {ticket.bookingid}
                    <br />
                    <strong>Name:</strong> {ticket.cusname}
                    <br />
                    <strong>Mobile:</strong> {ticket.mobilenumber}
                    <br />
                    <strong>Theatre:</strong> {ticket.theatre}
                    <br />
                    <strong>Tickets:</strong> {ticket.seatnumbers}
                    <br />
                    <strong>Show Date:</strong> {ticket.showdate}
                    <br />
                    <strong>Show Time:</strong> {ticket.showtime}
                    <br />
                  </p>

                  {/* ✅ Show Delete button only if user can delete */}
                  {canDelete(ticket) && (
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(ticket.bookingid)}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
