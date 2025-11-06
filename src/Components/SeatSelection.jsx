import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import './SeatSelection.css';

const SeatSelection = () => {
    const { showId } = useParams();
    const [seats, setSeats] = useState([]);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [movieId, setMovieId] = useState(null); // -> newly added line
    const [selectedShowDate, setSelectedShowDate] = useState("");
    const [theatreName, setTheatreName] = useState("");
    const [showTime, setShowTime] = useState("");
    const [reservedSeats, setReservedSeats] = useState([]);


    const navigate = useNavigate();

    useEffect(() => {
        const fetchSeats = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8090/api/seats?showId=${showId}`
                );
                console.log("Seats fetched:", response.data); // ✅ Check this in console
                setSeats(response.data);
            } catch (error) {
                console.error("Error fetching seats:", error);
            }
        };

        fetchSeats();
    }, [showId]);

    useEffect(() => {
        const fetchSeatsAndReserved = async () => {
            try {
                const seatsResponse = await axios.get(`http://localhost:8090/api/seats?showId=${showId}`);
                const reservedResponse = await axios.get(`http://localhost:8090/api/seats/reserved?showId=${showId}`);

                const reservedSeatNumbers = reservedResponse.data; // e.g. ["L12", "L13"]

                // Update seat objects to mark booked seats
                const seatsWithBookingStatus = seatsResponse.data.map(seat => ({
                    ...seat,
                    booked: reservedSeatNumbers.includes(seat.seatNumber),
                }));

                setSeats(seatsWithBookingStatus);
                setReservedSeats(reservedSeatNumbers);
            } catch (error) {
                console.error("Error fetching seats or reserved seats", error);
            }
        };

        fetchSeatsAndReserved();
    }, [showId]);


    useEffect(() => {
        const fetchShowDetails = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:8090/api/shows/by-id?showId=${showId}`
                );
                setMovieId(response.data.movieId);
                setSelectedShowDate(response.data.showDate);
                setTheatreName(response.data.theatreName);
                setShowTime(response.data.showTime);
            } catch (error) {
                console.error("Failed to fetch the show details", error);
            }
        };
        fetchShowDetails();
    }, [showId]);

    const handleSeatClick = (seat) => {
        if (seat.booked) return;

        // if (selectedSeats.some((s) => s.seatId === seat.seatId)) {
        //   setSelectedSeats(selectedSeats.filter((s) => s.seatId !== seat.seatId));
        // } else {
        //   setSelectedSeats([...selectedSeats, seat]);
        //
        if (selectedSeats.includes(seat.seatNumber)) {
            setSelectedSeats(selectedSeats.filter(sn => sn !== seat.seatNumber));
        } else {
            setSelectedSeats([...selectedSeats, seat.seatNumber]);
        }
    }

    const getSeatClass = (seat) => {
        if (seat.booked) return "seat booked";
        // if (selectedSeats.some((s) => s.seatId === seat.seatId))
        //   return "seat selected";
        // return "seat available";
        if (selectedSeats.includes(seat.seatNumber)) return "seat selected";
        return "seat available";
    };

    const groupSeatsByRow = (seats) => {
        return seats.reduce((acc, seat) => {
            if (!acc[seat.row]) acc[seat.row] = [];
            acc[seat.row].push(seat);
            return acc;
        }, {});
    };

    const groupedSeats = groupSeatsByRow(seats);

    const handleBookSeats = () => {
        console.log("Booking seats:", selectedSeats);
        navigate(`/book/${movieId}`, {
            state: {
                selectedSeats: selectedSeats,
                showDate: selectedShowDate,
                movieId,
                showId,
                theatreName,
                showTime
            }
        }
        )
    };

    return (

        <div className="seat-selection-container">

            <div className="seat-legend">
                <div className="legend-item">
                    <div className="legend-seat legend-available"></div>
                    <span>Available</span>
                </div>
                <div className="legend-item">
                    <div className="legend-seat legend-booked"></div>
                    <span>Booked</span>
                </div>
                <div className="legend-item">
                    <div className="legend-seat legend-selected"></div>
                    <span>Selected</span>
                </div>
            </div>


            {Object.keys(groupedSeats).length === 0 ? (
                <p>No seats available for this show.</p>
            ) : (
                Object.keys(groupedSeats).map((row) => (
                    <div key={row} className="seat-row">
                        <span className="row-label">{row}</span>
                        {groupedSeats[row].map((seat) => (
                            <button
                                key={seat.seatNumber}
                                className={getSeatClass(seat)}
                                onClick={() => handleSeatClick(seat)}
                                disabled={seat.booked}
                            >
                                {seat.seatNumber}
                            </button>
                        ))}
                    </div>
                ))
            )}

            <div className="curvy-header-container">
                <div className="curvy-header-text">All eyes on here</div>
                <div className="curvy-header-arrow">&#8595;</div>
                <svg className="curvy-line-svg" width="250" height="30" viewBox="0 0 240 24">
                    <path
                        d="M10, 18, Q120, 0, 230, 18"
                        stroke="#888"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="square"
                    />
                </svg>
            </div>

            {selectedSeats.length > 0 && (
                <button
                    type="button"
                    className="btn btn-primary mt-3"  // Bootstrap styles and margin-top spacing
                    onClick={handleBookSeats}
                >
                    Book Ticket
                </button>
            )}



        </div>
    );
};

export default SeatSelection;
