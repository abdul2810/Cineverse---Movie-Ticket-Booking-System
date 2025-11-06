import React, { useState } from "react";
import axios from "axios";

const UserLogin = ({ onSuccess, switchToRegister }) => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8090/api/user/login", formData, {
        withCredentials: true,
      });

      if (res.data.success) {
        onSuccess(res.data.user); // ✅ triggers handleLogin → closes modal
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  };

  return (
    <div className="p-3">
      <h3 className="mb-3">User Login</h3>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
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
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
      <div className="mt-3 text-center">
        <button
          className="btn btn-link"
          onClick={() => switchToRegister()}
        >
          Don’t have an account? Register
        </button>
      </div>
    </div>
  );
};

export default UserLogin;
