import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

const BookingSuccess = () => {
  const { bookingid } = useParams();
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8090/api/booking/${bookingid}`)
      .then((res) => setTicket(res.data));
  }, [bookingid]);

  if (!ticket)
    return <div className="text-center mt-5">Booking details loading...</div>;

  return (
    <div className="col-md-6 mx-auto mt-5 p-4 card shadow">
      <h3 className="text-success">Booking Successful!</h3>
      {/* <ul className="list-group list-group-flush my-3">
        <li className="list-group-item">
          <b>Movie ID:</b> {ticket.movieid}
        </li>
        <li className="list-group-item">
          <b>Booking ID:</b> {ticket.bookingid}
        </li>
        <li className="list-group-item">
          <b>Name:</b> {ticket.cusname}
        </li>
        <li className="list-group-item">
          <b>Mobile:</b> {ticket.mobilenumber}
        </li>
        <li className="list-group-item">
          <b>No. of Tickets:</b> {ticket.numberofticket}
        </li>
      </ul> */}

      <ul className="list-group list-group-flush my-3">
        <li className="list-group-item"><b>Movie:</b> {ticket.movieName}</li>
        <li className="list-group-item"><b>Theatre:</b> {ticket.theatreName}</li>
        <li className="list-group-item"><b>Show Date:</b> {new Date(ticket.showDate).toLocaleDateString()}</li>
        <li className="list-group-item"><b>Show Time:</b> {ticket.showTime}</li>
        <li className="list-group-item"><b>Seats:</b> {ticket.seatNumbers?.join(', ')}</li>
        <li className="list-group-item"><b>Name:</b> {ticket.cusName}</li>
        <li className="list-group-item"><b>Mobile:</b> {ticket.mobileNumber}</li>
        <li className="list-group-item"><b>No. of Tickets:</b> {ticket.numberOfTickets}</li>
      </ul>



      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </div>
  );
};

export default BookingSuccess;
