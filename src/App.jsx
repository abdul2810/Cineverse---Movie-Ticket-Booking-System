import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import AuthModal from "./Components/AuthModal";
import Home from "./Components/Home";
import MoviesByLanguage from "./Components/MoviesByLanguage";
import BookMovieForm from "./Components/BookMovieForm";
import BookingSuccess from "./Components/BookingSuccess";
import AddMovie from "./Components/AddMovie";
import MoviesAdminList from "./Components/MoviesAdminList";
import ErrorPage from "./Components/ErrorPage";
import UpdateMovie from "./Components/UpdateMovie";
import MyBookings from "./Components/MyBooking";
import Footer from "./Components/Footer";
import AddShowTimeForm from "./Components/AddShowTimeForm";
import TheatreList from "./Components/TheatreList";
import SeatSelection from "./Components/SeatSelection";
import PaymentPage from "./Components/PaymentPage";
import MovieDetail from "./Components/MovieDetail";  // ✅ import MovieDetail

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("user"));
  const [user, setUser] = useState(
    localStorage.getItem("user")
      ? JSON.parse(localStorage.getItem("user"))
      : null
  );
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authModalTab, setAuthModalTab] = useState("login");
  const [redirectAfterLogin, setRedirectAfterLogin] = useState(null);

  // 🔴 Force logout on refresh
  useEffect(() => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUser(null);
  }, []);

  const handleLogin = (userObj) => {
    setIsLoggedIn(true);
    setUser(userObj);
    localStorage.setItem("user", JSON.stringify(userObj));
    setShowAuthModal(false);
    if (redirectAfterLogin) {
      window.location.href = redirectAfterLogin;
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem("user");
    setRedirectAfterLogin(null);
    window.location.href = "/";
  };

  const contextProps = {
    isLoggedIn,
    user,
    setShowAuthModal,
    setAuthModalTab,
    setRedirectAfterLogin,
    handleLogout,
  };

  return (
    <div className="app-wrapper">
      <BrowserRouter>
        <Header {...contextProps} />

        <AuthModal
          show={showAuthModal}
          onHide={() => setShowAuthModal(false)}
          tab={authModalTab}
          setTab={setAuthModalTab}
          handleLogin={handleLogin}
        />

        <main className="app-content container mt-3 mb-4">
          <Routes>
            <Route path="/" element={<Home {...contextProps} />} />
            <Route path="/movies/lang/:lang" element={<MoviesByLanguage {...contextProps} />} />
            <Route path="/book/:movieid" element={<BookMovieForm {...contextProps} />} />
            <Route path="/booking-success/:bookingid" element={<BookingSuccess {...contextProps} />} />
            <Route path="/add-movie" element={<AddMovie {...contextProps} />} />
            <Route path="/update-movie/:movieid" element={<UpdateMovie {...contextProps} />} />
            <Route path="/admin/movies" element={<MoviesAdminList {...contextProps} />} />
            <Route path="/my-bookings" element={<MyBookings user={user} />} />

            {/* ✅ New Movie Detail Route */}
            <Route path="/movie/:movieid" element={<MovieDetail />} />

            <Route path="/add-showtime/:movieid" element={<AddShowTimeForm />} />
            <Route path="/movie/:movieid/theatres" element={<TheatreList />} />
            <Route path="/select-seats/:showId" element={<SeatSelection />} />
            <Route path="/payment/:movieid" element={<PaymentPage />} />
            
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </main>

        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
