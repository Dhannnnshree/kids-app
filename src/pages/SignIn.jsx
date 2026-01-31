// src/pages/SignIn.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/signin.css"; // custom styles (create below)

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();
    console.log("Sign in with:", email, password);
    // TODO: hook up real auth
  };

  const handleSocialLogin = (provider) => {
    console.log(`Sign in with ${provider}`);
    // TODO: OAuth flows
  };

  return (
    <div className="signin-page d-flex align-items-center justify-content-center min-vh-100">
      <div className="card signin-card shadow-lg p-3 p-md-4" style={{ maxWidth: 520, width: "100%" }}>
        <div className="text-center mb-3">
          <div className="profile-circle mx-auto mb-3">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
              alt="User"
              className="rounded-circle profile-img"
            />
          </div>
          <h2 className="h4 fw-bold mb-1">Sign In</h2>
          <p className="text-muted mb-3">Welcome back — sign in to continue</p>
        </div>

        <form onSubmit={handleSignIn}>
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

          <div className="mb-2">
            <input
              type="password"
              className="form-control form-control-lg"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-end mb-3">
            <Link to="/forgot-password" className="small text-muted">
              Forgot Your Password?
            </Link>
          </div>

          <button type="submit" className="btn btn-primary w-100 btn-lg mb-3 signin-btn">
            Sign In
          </button>
        </form>

        <div className="d-flex align-items-center my-3">
          <hr className="flex-grow-1" />
          <span className="mx-2 text-muted small">Or</span>
          <hr className="flex-grow-1" />
        </div>

        <div className="d-flex justify-content-center gap-2 mb-3">
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            className="btn btn-light social-btn"
            aria-label="Sign in with Google"
            title="Google"
          >
            {/* Google svg */}
            <svg className="icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden>
              <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115Z"/>
              <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 0 1-6.723-4.823l-4.04 3.067A11.965 11.965 0 0 0 12 24c2.933 0 5.735-1.043 7.834-3l-3.793-2.987Z"/>
              <path fill="#4A90E2" d="M19.834 21c2.195-2.048 3.62-5.096 3.62-9 0-.71-.109-1.473-.272-2.182H12v4.637h6.436c-.317 1.559-1.17 2.766-2.395 3.558L19.834 21Z"/>
              <path fill="#FBBC05" d="M5.277 14.268A7.12 7.12 0 0 1 4.909 12c0-.782.125-1.533.357-2.235L1.24 6.65A11.934 11.934 0 0 0 0 12c0 1.92.445 3.73 1.237 5.335l4.04-3.067Z"/>
            </svg>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            className="btn btn-light social-btn"
            aria-label="Sign in with Facebook"
            title="Facebook"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("LinkedIn")}
            className="btn btn-light social-btn"
            aria-label="Sign in with LinkedIn"
            title="LinkedIn"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden><path fill="#0A66C2" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </button>
        </div>

        <p className="text-center small text-muted">
          Don't have an account?{" "}
          <Link to="/signup" className="fw-semibold text-primary">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
