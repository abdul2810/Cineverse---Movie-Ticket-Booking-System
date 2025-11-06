import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-3 mt-4">
      <div className="container text-center">
        <small>
          &copy; {year} MovieBooking App | Developed by <span className="text-info">Abdul Razack M</span>
        </small>
      </div>
    </footer>
  );
};

export default Footer;
