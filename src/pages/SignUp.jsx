// src/pages/SignUp.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/signup.css"; // custom styles (create below)

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignUp = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    console.log("Sign up with:", { email, firstName, lastName, password });
    // TODO: API call / validation
  };

  return (
    <div className="signup-page d-flex align-items-center justify-content-center min-vh-100 p-3">
      <div className="card signup-card shadow-lg position-relative overflow-hidden" style={{ maxWidth: 680, width: "100%" }}>
        {/* Decorative wave (positioned top-right) */}
        <div className="wave-top position-absolute d-none d-md-block" aria-hidden>
          {/* inline SVG */}
          <svg viewBox="0 0 200 200" className="w-100 h-100" preserveAspectRatio="none">
            <path
              fill="#8EE4C1"
              d="M43.5,-65.5C56.4,-58.3,67.1,-46.3,73.9,-32.2C80.7,-18.1,83.6,-2,81.2,13.1C78.8,28.2,71.1,42.3,60.3,53.4C49.5,64.5,35.6,72.6,20.4,76.8C5.2,81,-11.3,81.3,-26.1,76.9C-40.9,72.5,-53.9,63.4,-64.8,51.5C-75.7,39.6,-84.5,24.9,-87.2,8.9C-89.9,-7.1,-86.5,-24.4,-78.3,-38.7C-70.1,-53,-57.1,-64.3,-42.6,-70.8C-28.1,-77.3,-12.1,-79,1.8,-81.6C15.7,-84.2,30.6,-72.7,43.5,-65.5Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>

        <div className="card-body p-4 p-md-5">
          <h2 className="h3 fw-bold text-center mb-4">Sign Up</h2>

          <form onSubmit={handleSignUp}>
            <div className="mb-3">
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="row g-3 mb-3">
              <div className="col-sm-6">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div className="col-sm-6">
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control form-control-lg"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn signup-btn w-100 btn-lg mt-2">
              Next
            </button>
          </form>

          <p className="text-center small text-muted mt-4">
            Already have an account?{" "}
            <Link to="/signin" className="fw-semibold text-primary text-decoration-none">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
