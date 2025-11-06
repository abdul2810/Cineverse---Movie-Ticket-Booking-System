import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";

const Header = ({
    isLoggedIn,
    user,
    setShowAuthModal,
    setAuthModalTab,
    setRedirectAfterLogin,
    handleLogout,
}) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [loginDropdownOpen, setLoginDropdownOpen] = useState(false);
    const navigate = useNavigate();

    const loginDropdownRef = useRef();
    const profileDropdownRef = useRef(); // ✅ new ref

    // Close login dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(e) {
            if (loginDropdownRef.current && !loginDropdownRef.current.contains(e.target)) {
                setLoginDropdownOpen(false);
            }
            // Close profile dropdown
            if (profileDropdownRef.current && !profileDropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }

        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const location = useLocation();

    useEffect(() => {
        const query = new URLSearchParams(location.search).get("search");
        if (location.pathname === "/" && !query) {
            setSearchTerm(""); // clear only when on home without search
        }
    }, [location]);


    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm) {
            navigate(`/?search=${encodeURIComponent(searchTerm)}`);
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow">
            <div className="container-fluid">
                {/* Logo */}
                <Link className="navbar-brand d-flex align-items-center" to="/">
                    <img
                        src={Logo}
                        alt="Logo"
                        style={{ height: "40px" }}
                        className="me-2"
                    />
                    {/* <span className="fw-bold">Cineverse</span> */}
                </Link>

                {/* Search Bar */}
                <form
                    className="d-flex me-auto w-50"
                    role="search"
                    onSubmit={handleSearch}
                >
                    <input
                        className="form-control me-2"
                        type="search"
                        placeholder="Search Movies"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </form>

                {/* ✅ If NOT logged in → show dropdown (Admin/User choice) */}
                {!isLoggedIn ? (
                    <div className="position-relative" ref={loginDropdownRef}>
                        <button
                            className="btn btn-outline-light"
                            onClick={() => setLoginDropdownOpen(!loginDropdownOpen)}
                        >
                            Login / Sign Up
                        </button>
                        {loginDropdownOpen && (
                            <ul
                                className="dropdown-menu show"
                                style={{ right: 0, left: "auto" }}
                            >
                                {/* Admin login option */}
                                <li>
                                    <button
                                        className="dropdown-item"
                                        onClick={() => {
                                            setShowAuthModal(true);
                                            setAuthModalTab("login"); // Existing Admin login modal
                                            setLoginDropdownOpen(false);
                                            localStorage.setItem("loginAs", "admin");
                                        }}
                                    >
                                        Admin
                                    </button>
                                </li>

                                {/* User login option */}
                                <li>
                                    <button
                                        className="dropdown-item"
                                        onClick={() => {
                                            setShowAuthModal(true);
                                            setAuthModalTab("user-login"); // NEW User login modal
                                            setLoginDropdownOpen(false);
                                            localStorage.setItem("loginAs", "user");
                                        }}
                                    >
                                        User
                                    </button>
                                </li>
                            </ul>
                        )}
                    </div>
                ) : (
                    // ✅ If logged in → show profile dropdown
                    <div className="position-relative" ref={profileDropdownRef}>
                        <button
                            className="btn btn-outline-light dropdown-toggle"
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            style={{ minWidth: "120px" }}
                        >
                            {user.name || user.email || "Profile"}
                        </button>

                        {dropdownOpen && (
                            <ul
                                className="dropdown-menu show"
                                style={{ right: 0, left: "auto" }}
                            >
                                {/* ✅ Admin-only options */}
                                {user.userType === "admin" && (
                                    <>
                                        <li>
                                            <button
                                                className="dropdown-item"
                                                onClick={() => {
                                                    setDropdownOpen(false);
                                                    navigate("/add-movie");
                                                }}
                                            >
                                                Add Movie
                                            </button>
                                        </li>
                                        <li>
                                            <button
                                                className="dropdown-item"
                                                onClick={() => {
                                                    setDropdownOpen(false);
                                                    navigate("/admin/movies");
                                                }}
                                            >
                                                View Movies
                                            </button>
                                        </li>
                                        <li><hr className="dropdown-divider" /></li>
                                    </>
                                )}

                                {/* ✅ Common option: My Bookings */}
                                <li>
                                    <Link
                                        className="dropdown-item"
                                        to="/my-bookings"
                                        onClick={() => setDropdownOpen(false)}
                                    >
                                        My Bookings
                                    </Link>
                                </li>

                                <li><hr className="dropdown-divider" /></li>

                                {/* ✅ Common option: Logout */}
                                <li>
                                    <button
                                        className="dropdown-item text-danger"
                                        onClick={() => {
                                            setDropdownOpen(false);
                                            handleLogout();
                                        }}
                                    >
                                        Logout
                                    </button>
                                </li>
                            </ul>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Header;
