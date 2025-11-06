import React, { useState } from "react";
import axios from "axios";

const Login = ({ onSuccess, switchToRegister }) => {
  const [formData, setFormData] = useState({ email: "", pass: "" });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      // ✅ POST request to the /api/login endpoint (JSON body)
      const res = await axios.post("http://localhost:8090/api/login", formData);

      if (res.data.success) {
        // ✅ Login successful
        onSuccess(res.data.user); // You receive user: { email, name }
      } else {
        // ❌ Invalid credentials
        setError("Invalid email or password.");
      }
    } catch (err) {
      // ⚠️ Network/backend error
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          autoComplete="username"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          type="password"
          name="pass"
          className="form-control"
          autoComplete="current-password"
          value={formData.pass}
          onChange={handleChange}
          required
        />
      </div>

      <button className="btn btn-primary w-100" type="submit">
        Login
      </button>

      <div className="mt-3 text-center">
        Don&apos;t have an account?{" "}
        <button className="btn btn-link p-0" type="button" onClick={switchToRegister}>
          Click here to register
        </button>
      </div>
    </form>
  );
};

export default Login;
