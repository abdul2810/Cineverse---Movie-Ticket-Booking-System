import React, { useState } from "react";
import axios from "axios";

const UserRegister = ({ onSuccess, switchToLogin }) => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8090/api/user/register", formData);
      setSuccess("Registration successful! Please login.");
      setError("");
      setFormData({ name: "", email: "", password: "" });

      // Switch to login after short delay
      setTimeout(() => {
        switchToLogin();
      }, 1500);
    } catch (err) {
      setError("Registration failed. Try again.");
    }
  };

  return (
    <div className="p-3">
      <h3 className="mb-3">User Register</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="form-control mb-3"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-3"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="form-control mb-3"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit" className="btn btn-success w-100">
          Register
        </button>
      </form>
      <div className="mt-3 text-center">
        <button className="btn btn-link" onClick={switchToLogin}>
          Already have an account? Login
        </button>
      </div>
    </div>
  );
};

export default UserRegister;
