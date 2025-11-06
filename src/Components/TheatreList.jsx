import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const TheatreList = () => {
  const { movieid } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});
  const [selectedDate, setSelectedDate] = useState("");
  const [availableDates, setAvailableDates] = useState([]);
  const [shows, setShows] = useState([]);
  const [theatres, setTheatres] = useState([]);

  // Helper: parse date string YYYY-MM-DD as local date without timezone shifts
  const parseDateLocal = (dateStr) => {
    const [year, month, day] = dateStr.split("-");
    return new Date(year, month - 1, day);
  };

  // Helper: get date only of Date object (reset time)
  const getDateOnly = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  };

  // Helper: format Date object as YYYY-MM-DD string
  const formatDateYYYYMMDD = (date) => {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const dd = String(date.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  };

  // Helper: parse showTime "HH:mm" into integer minutes from midnight
  const parseTimeToMinutes = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 60 + minutes;
  };

  // Fetch movie details and generate available dates from today or release date
  useEffect(() => {
    axios
      .get(`http://localhost:8090/api/movies/${movieid}`)
      .then((res) => {
        setMovie(res.data);

        const releaseDate = parseDateLocal(res.data.relesedate);
        const today = getDateOnly(new Date());

        const startDate = today >= releaseDate ? today : releaseDate;

        const nextDays = Array.from({ length: 7 }, (_, i) => {
          const date = new Date(startDate);
          date.setDate(startDate.getDate() + i);
          return formatDateYYYYMMDD(date);
        });

        setAvailableDates(nextDays);
        setSelectedDate(nextDays[0]);
      })
      .catch((error) => {
        console.error("Failed to fetch movie details:", error);
      });
  }, [movieid]);

  // Fetch shows for the selected date
  useEffect(() => {
    if (selectedDate) {
      axios
        .get("http://localhost:8090/api/shows", {
          params: { movieId: movieid, date: selectedDate },
        })
        .then((res) => setShows(res.data))
        .catch((error) => {
          console.error("Failed to fetch shows:", error);
          setShows([]);
        });
    }
  }, [movieid, selectedDate]);

  // Fetch all theatres once
  useEffect(() => {
    axios
      .get("http://localhost:8090/api/theatres")
      .then((res) => setTheatres(res.data))
      .catch((error) => {
        console.error("Failed to fetch theatres:", error);
        setTheatres([]);
      });
  }, []);

  // Filtering shows based on current time and selected date
  const filteredShows = (() => {
    if (!selectedDate || shows.length === 0) return [];

    const now = new Date();
    const currentLocalDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const [year, month, day] = selectedDate.split("-");
    const selectedDateObj = new Date(Number(year), Number(month) - 1, Number(day));

    const isToday =
      selectedDateObj.getFullYear() === currentLocalDate.getFullYear() &&
      selectedDateObj.getMonth() === currentLocalDate.getMonth() &&
      selectedDateObj.getDate() === currentLocalDate.getDate();

    const isPastDate = selectedDateObj < currentLocalDate;

    return shows.filter((show) => {
      if (isPastDate) return false; // No shows for past dates

      if (isToday) {
        // Allow showtimes that are starting or upcoming (+1 minute grace)
        const showMinutes = parseTimeToMinutes(show.showTime);
        return currentMinutes <= showMinutes + 1;
      }

      // Future dates, show all times
      return true;
    });
  })();

  // Group filtered shows by theatreId and showTime (avoid duplicates)
  const groupedShows = filteredShows.reduce((acc, show) => {
    const { theatreId, showTime } = show;
    if (!acc[theatreId]) acc[theatreId] = new Map();
    if (!acc[theatreId].has(showTime)) {
      acc[theatreId].set(showTime, show);
    }
    return acc;
  }, {});

  // Get theatre name and location for display
  const getTheatreName = (id) => {
    const t = theatres.find((t) => Number(t.id) === Number(id));
    return t ? `${t.name} – ${t.location}` : `Theatre #${id}`;
  };

  // On clicking a show, navigate to seat selection page
  const handleShowClick = (show) => {
    navigate(`/select-seats/${show.id}`, {
      state: {
        showId: show.id,
        showDate: show.showDate,
        showTime: show.showTime,
        theatreId: show.theatreId,
        movieName: movie.moviename,
      },
    });
  };

  return (
    <div className="container mt-4">
      <h3>{movie.moviename}</h3>

      {/* Date selection buttons */}
      <div className="d-flex gap-2 my-3 flex-wrap">
        {availableDates.map((date) => (
          <button
            key={date}
            className={`btn btn-sm ${
              date === selectedDate ? "btn-dark" : "btn-outline-secondary"
            }`}
            onClick={() => setSelectedDate(date)}
          >
            {new Date(date).toLocaleDateString("en-IN", {
              weekday: "short",
              day: "2-digit",
              month: "short",
            })}
          </button>
        ))}
      </div>

      {/* Show theatres and their showtimes */}
      {Object.keys(groupedShows).length === 0 ? (
        <p className="text-muted">❌ No shows available.</p>
      ) : (
        Object.entries(groupedShows).map(([theatreId, showMap]) => (
          <div key={theatreId} className="mb-4 border rounded p-3 shadow-sm">
            <h5 className="mb-2">🏛 {getTheatreName(theatreId)}</h5>
            <div className="d-flex flex-wrap gap-2">
              {Array.from(showMap.values()).map((show) => (
                <button
                  key={show.id}
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => handleShowClick(show)}
                >
                  {show.showTime}
                </button>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TheatreList;
