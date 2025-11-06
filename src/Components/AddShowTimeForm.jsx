import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const showTimeOptions = [
  { value: "09:00", label: "09:00" },
  { value: "12:30", label: "12:30" },
  { value: "16:00", label: "16:00" },
  { value: "19:30", label: "19:30" },
  { value: "23:00", label: "23:00" },
];

const AddShowTimeForm = () => {
  const { movieid } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState({});
  const [theatres, setTheatres] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  // Track showtimes per theatre as { [theatreId]: Set of showTimes }
  const [theatreShowtimes, setTheatreShowtimes] = useState({});

  // 1. Load movie details & set selectedDate
  // useEffect(() => {
  //   axios.get(`http://localhost:8090/api/movies/${movieid}`).then((res) => {
  //     setMovie(res.data);
  //     setSelectedDate(res.data.relesedate);
  //   });
  // }, [movieid]);

  useEffect(() => {
    axios.get(`http://localhost:8090/api/movies/${movieid}`).then((res) => {
      const releaseDate = res.data.relesedate; // expected format: YYYY-MM-DD
      const today = new Date();

      // Format today's date as YYYY-MM-DD
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, "0");
      const dd = String(today.getDate()).padStart(2, "0");
      const todayStr = `${yyyy}-${mm}-${dd}`;

      // Compare dates as strings (ISO format) works since YYYY-MM-DD lex order is chronological
      const startDate = todayStr > releaseDate ? todayStr : releaseDate;

      setMovie(res.data);
      setSelectedDate(startDate);
    });
  }, [movieid]);


  // 2. Fetch theatres list
  useEffect(() => {
    axios.get("http://localhost:8090/api/theatres").then((res) => {
      setTheatres(res.data);
    });
  }, []);

  // 3. Load existing shows per movieId and selectedDate and build theatreShowtimes map
  useEffect(() => {
    if (selectedDate) {
      axios
        .get("http://localhost:8090/api/shows", {
          params: { movieId: movieid, date: selectedDate },
        })
        .then((res) => {
          // Build a map: { theatreId: Set of showTimes }
          const map = {};
          res.data.forEach((show) => {
            if (!map[show.theatreId]) map[show.theatreId] = new Set();
            map[show.theatreId].add(show.showTime);
          });
          setTheatreShowtimes(map);
        })
        .catch(() => {
          setTheatreShowtimes({});
          alert("No existing shows found for this date.");
        });
    }
  }, [movieid, selectedDate]);

  // 4. Handle checkbox toggle for theatre & time
  const handleCheckboxToggle = (theatreId, showTime) => {
    setTheatreShowtimes((prev) => {
      const updated = { ...prev };
      const existingSet = new Set(updated[theatreId] || []);
      if (existingSet.has(showTime)) {
        existingSet.delete(showTime);
        if (existingSet.size === 0) {
          delete updated[theatreId];
        } else {
          updated[theatreId] = existingSet;
        }
      } else {
        existingSet.add(showTime);
        updated[theatreId] = existingSet;
      }
      return updated;
    });
  };

  // 5. Submit form — send all selected theatre-showtimes to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDate || Object.keys(theatreShowtimes).length === 0) {
      alert("Please select date and at least one showtime for a theatre.");
      return;
    }

    const theatresPayload = Object.entries(theatreShowtimes).map(([theatreId, timesSet]) => ({
      theatreId: Number(theatreId),
      showtimes: Array.from(timesSet),
    }));

    const payload = {
      movieId: Number(movieid),
      showDate: selectedDate,
      theatres: theatresPayload,
    };

    try {
      await axios.post("http://localhost:8090/api/shows/create", payload);
      alert("Showtimes updated successfully!");
      navigate("/admin/movies");
    } catch (err) {
      alert("Failed to save showtimes. Please try again.");
    }
  };

  return (
    <div className="container mt-5">
      <h3>
        Add/Update Show Time for{" "}
        <span className="text-primary">{movie.moviename}</span>
      </h3>

      <form onSubmit={handleSubmit}>
        {/* Date selection */}
        <div className="mb-3">
          <label className="form-label">Show Date</label>
          <input
            type="date"
            className="form-control"
            value={selectedDate}
            min={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            required
          />
        </div>

        {/* Table with Theatres and Showtime checkboxes */}
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Theatre</th>
                {showTimeOptions.map((st) => (
                  <th key={st.value} className="text-center">
                    {st.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {theatres.map((theatre) => (
                <tr key={theatre.id}>
                  <td>
                    <strong>{theatre.name}</strong>
                    <br />
                    <small className="text-muted">{theatre.location}</small>
                  </td>
                  {showTimeOptions.map((st) => {
                    const checked = theatreShowtimes[theatre.id]?.has(st.value) ?? false;
                    return (
                      <td key={st.value} className="text-center">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleCheckboxToggle(theatre.id, st.value)}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Submit button */}
        <button type="submit" className="btn btn-success mt-3">
          Save Showtimes
        </button>
      </form>
    </div>
  );
};

export default AddShowTimeForm;
