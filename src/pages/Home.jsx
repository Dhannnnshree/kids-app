// src/pages/Home.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [streak] = useState(0);
  const [level] = useState(1);
  const [completionRate] = useState(0);

  const Pill = ({ children }) => (
    <span className="pill me-2 mb-2">{children}</span>
  );

  return (
    <div className="min-vh-100 site-bg">
      {/* Header */}
      <header className="py-3 shadow-sm header-gradient">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <div className="logo-pill d-flex align-items-center justify-content-center">
              <i className="bi bi-stars fs-4 text-purple"></i>
            </div>
            <div>
              <h1 className="h5 mb-0 text-white fw-bold">EduPlay Mindcare</h1>
              <small className="text-white-50">For happy smart kids</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <Link to="/signin" className="btn btn-sm btn-trans text-white">
              <i className="bi bi-box-arrow-in-right me-1"></i> Login
            </Link>

            <Link to="/signup" className="btn btn-sm btn-outline-light btn-trans">
              <i className="bi bi-person-plus me-1"></i> Sign Up
            </Link>

            <Link to="/parent" className="btn btn-sm btn-white text-cyan fw-semibold">
              <i className="bi bi-people me-1"></i> Parent Dashboard
            </Link>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container py-4">
        {/* Welcome Card */}
        <div className="card mb-4 welcome-card shadow-lg border-warning border-4">
          <div className="card-body d-flex align-items-center gap-3">
            <div className="big-sparkle d-flex align-items-center justify-content-center">
              <i className="bi bi-stars fs-3 text-white"></i>
            </div>
            <div>
              <h2 className="h4 mb-1 text-purple fw-bold">Hi, beve! 👋</h2>
              <p className="mb-0 text-muted">Let's learn something amazing today!</p>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="row gy-4 mb-4">
          <div className="col-lg-6">
            <div className="card text-white bg-success shadow-lg h-100 hover-zoom">
              <div className="card-body">
                <div className="d-flex align-items-start gap-3 mb-3">
                  <i className="bi bi-journal-bookmark fs-1"></i>
                  <div>
                    <small className="text-white-50 text-uppercase">📚 Today's Challenge</small>
                    <h3 className="h3 fw-bold mb-1">Learn 3 New Words</h3>
                    <p className="mb-0">Expand your vocabulary</p>
                  </div>
                </div>
                <button className="btn btn-outline-light mt-3">
                  Start Challenge <i className="bi bi-arrow-right ms-2"></i>
                </button>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card text-white bg-primary shadow-lg h-100 hover-zoom">
              <div className="card-body">
                <small className="text-white-50 text-uppercase">🎯 Fun Fact of the Day</small>
                <h3 className="h3 fw-bold">🐙 Octopuses have three hearts!</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Category Cards */}
        <div className="row gy-4 mb-4">
          <div className="col-md-4">
            <Link to="/education" aria-label="Open Education page" className="text-decoration-none block">
              <div className="card h-100 shadow category-edu hover-zoom">
                <div className="card-body position-relative">
                  <span className="badge bg-white text-dark position-absolute top-3 end-3">30+ Lessons</span>
                  <div className="avatar-white mb-3 d-flex align-items-center justify-content-center">
                    <i className="bi bi-mortarboard fs-3 text-success"></i>
                  </div>
                  <h5 className="fw-bold">Education</h5>
                  <p className="text-muted">Learn & Explore! 📚</p>
                  <div className="d-flex flex-wrap">
                    <Pill>Lessons</Pill>
                    <Pill>Quizzes</Pill>
                    <Pill>Activities</Pill>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-4">
            <Link to="/entertainment" className="text-decoration-none">
              <div className="card h-100 shadow category-ent hover-zoom">
                <div className="card-body position-relative">
                  <span className="badge bg-white text-dark position-absolute top-3 end-3">50+ Games</span>
                  <div className="avatar-white mb-3 d-flex align-items-center justify-content-center">
                    <i className="bi bi-controller fs-3 text-pink"></i>
                  </div>
                  <h5 className="fw-bold">Entertainment</h5>
                  <p className="text-muted">Play & Have Fun! 🎮</p>
                  <div className="d-flex flex-wrap">
                    <Pill>Games</Pill>
                    <Pill>Stories</Pill>
                    <Pill>Activities</Pill>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          <div className="col-md-4">
            <Link to="/mental-support" className="text-decoration-none">
              <div className="card h-100 shadow category-mental hover-zoom">
                <div className="card-body position-relative">
                  <span className="badge bg-white text-dark position-absolute top-3 end-3">Support</span>
                  <div className="avatar-white mb-3 d-flex align-items-center justify-content-center">
                    <i className="bi bi-heart fs-3 text-indigo"></i>
                  </div>
                  <h5 className="fw-bold">Mental Support</h5>
                  <p className="text-muted">Calm exercises, stories & tips 🧘‍♀️</p>
                  <div className="d-flex flex-wrap">
                    <Pill>Calm</Pill>
                    <Pill>Stories</Pill>
                    <Pill>Tips</Pill>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Progress Card */}
        <div className="card shadow-lg p-3 mb-4 progress-card">
          <div className="card-body">
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-trophy text-warning fs-4"></i>
              <h4 className="mb-0 text-purple fw-bold">Your Progress</h4>
            </div>

            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <small className="text-muted">Completion Rate</small>
                <strong className="text-purple">{completionRate}%</strong>
              </div>
              <div className="progress" style={{ height: 10 }}>
                <div className="progress-bar" style={{ width: `${completionRate}%` }} />
              </div>
            </div>

            <div className="row g-3">
              <div className="col-6">
                <div className="card small-stat shadow-sm">
                  <div className="card-body text-center">
                    <div className="text-blue small-icon mb-1"><i className="bi bi-fire"></i></div>
                    <small className="d-block text-muted">Streak</small>
                    <h3 className="mb-0">{streak} days</h3>
                  </div>
                </div>
              </div>

              <div className="col-6">
                <div className="card small-stat shadow-sm">
                  <div className="card-body text-center">
                    <div className="text-purple small-icon mb-1"><i className="bi bi-award"></i></div>
                    <small className="d-block text-muted">Level</small>
                    <h3 className="mb-0">{level}</h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 text-center text-muted">🎉 Keep going! You're doing amazing!</div>
          </div>
        </div>
      </main>
    </div>
  );
}
