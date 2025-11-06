import React, { useState } from "react";
import axios from "axios";

const Register = ({ switchToLogin }) => {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    age: "",
    gender: "male",
    location: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!formData.name) errs.name = "Name required";
    if (!formData.age) errs.age = "Age required";
    if (!formData.email) errs.email = "Email required";
    if (!formData.password) errs.password = "Password required";
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setServerError("");
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    try {
      const res = await axios.post("http://localhost:8090/insertUserr", formData);
      if (res.status === 200) {
        setRegistrationSuccess(true);
        // Wait for a second, then switch to login
        setTimeout(() => {
          switchToLogin();
        }, 1500);
      } else {
        setServerError("Registration failed. Try again.");
      }
    } catch (err) {
      setServerError("Error registering user. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {registrationSuccess && (
        <div className="alert alert-success">
          ✅ Registered successfully! Redirecting to login...
        </div>
      )}
      {serverError && <div className="alert alert-danger">{serverError}</div>}

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {errors.email && <div className="text-danger">{errors.email}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Name</label>
        <input
          type="text"
          name="name"
          className="form-control"
          value={formData.name}
          onChange={handleChange}
          required
        />
        {errors.name && <div className="text-danger">{errors.name}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Age</label>
        <input
          type="number"
          name="age"
          className="form-control"
          value={formData.age}
          onChange={handleChange}
          required
        />
        {errors.age && <div className="text-danger">{errors.age}</div>}
      </div>

      <div className="mb-3">
        <label className="form-label">Gender</label>
        <select
          name="gender"
          className="form-select"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="male">Male</option>
          <option value="Female">Female</option>
          <option value="others">Others</option>
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Location</label>
        <input
          type="text"
          name="location"
          className="form-control"
          value={formData.location}
          onChange={handleChange}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Password</label>
        <input
          type="password"
          name="password"
          className="form-control"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {errors.password && <div className="text-danger">{errors.password}</div>}
      </div>

      <button className="btn btn-success w-100" type="submit">
        Register
      </button>

      <div className="mt-3 text-center">
        Already have an account?{" "}
        <button
          className="btn btn-link p-0"
          type="button"
          onClick={switchToLogin}
        >
          Click here to login
        </button>
      </div>
    </form>
  );
};

export default Register;
