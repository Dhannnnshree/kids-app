// src/pages/Education/Education3to6.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Education3to6() {
  const lessons = [
    { id: 1, title: "ABC Song", description: "Learn the alphabet with a fun song!", icon: "bi-music-note", colorClass: "edu-gradient" },
    { id: 2, title: "Count to 10", description: "Learn to count from 1 to 10 with colorful objects", icon: "bi-hash", colorClass: "edu-gradient" },
    { id: 3, title: "Colors & Shapes", description: "Discover different colors and basic shapes", icon: "bi-palette", colorClass: "edu-gradient" }
  ];

  return (
    <div className="min-vh-100 site-bg">
      {/* Header */}
      <header className="py-3 shadow-sm header-gradient">
        <div className="container d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-3">
            <div className="logo-pill d-flex align-items-center justify-content-center">
              <i className="bi bi-stars fs-4 text-purple" />
            </div>
            <div>
              <h1 className="h5 mb-0 text-white fw-bold">EduPlay Mindcare</h1>
              <small className="text-white-50">For happy smart kids</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <NavLink to="/" className="btn btn-sm btn-trans text-white">
              <i className="bi bi-house-door me-1" /> Home
            </NavLink>
            <NavLink to="/parent" className="btn btn-sm btn-outline-light btn-trans">
              <i className="bi bi-people me-1" /> Parent
            </NavLink>
          </div>
        </div>
      </header>

      <main className="container py-4">
        {/* Back Button */}
        <div className="mb-3">
          <NavLink to="/" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2" /> Back to Home
          </NavLink>
        </div>

        {/* Hub Header */}
        <div className="card mb-4 edu-card shadow-lg">
          <div className="card-body d-flex align-items-center gap-3">
            <div className="white-circle d-flex align-items-center justify-content-center">
              <i className="bi bi-book fs-4 text-success" />
            </div>
            <div>
              <h2 className="h4 mb-1 text-white fw-bold">Education Hub 📚</h2>
              <p className="mb-0 text-white-50">Learn amazing things every day!</p>
            </div>
          </div>
        </div>

        {/* Age Navigation */}
        <div className="mb-4">
          <div className="btn-group age-filter" role="group" aria-label="Age filters">
            <NavLink to="/education" end className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}>
              <i className="bi bi-people-fill me-1" /> Ages 3-6
            </NavLink>

            <NavLink to="/education/7-9" className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}>
              <i className="bi bi-book me-1" /> Ages 7-9
            </NavLink>

            <NavLink to="/education/10-12" className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}>
              <i className="bi bi-target me-1" /> Ages 10-12
            </NavLink>
          </div>
        </div>

        {/* Lessons */}
        <section className="mb-5">
          <div className="d-flex align-items-center gap-3 mb-3">
            <div className="badge bg-success p-3 rounded-2">
              <i className="bi bi-journal-bookmark text-white" />
            </div>
            <h3 className="h5 mb-0 text-purple fw-bold">Lessons 📖</h3>
          </div>

          <div className="row gy-4">
            {lessons.map((lesson) => (
              <div key={lesson.id} className="col-12 col-md-6 col-lg-4">
                <div className={`card text-white ${lesson.colorClass} h-100 shadow-sm`}>
                  <div className="card-body position-relative">
                    <span className="badge bg-white text-dark position-absolute top-0 end-0 m-2">NEW</span>

                    <div className="white-icon mb-3 d-flex align-items-center justify-content-center">
                      <i className={`bi ${lesson.icon} fs-3 text-success`} />
                    </div>

                    <h5 className="fw-bold">{lesson.title}</h5>
                    <p className="small mb-3">{lesson.description}</p>

                    <button className="btn btn-light w-100">
                      <i className="bi bi-play-fill me-2" /> Start Lesson
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quizzes */}
        <section className="mb-5">
          <div className="d-flex align-items-center gap-3 mb-3">
            <div className="badge bg-warning p-3 rounded-2">
              <i className="bi bi-lightbulb text-white" />
            </div>
            <h3 className="h5 mb-0 text-purple fw-bold">Mini Quizzes ⭐</h3>
          </div>

          <div className="row gy-4">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card text-white quiz-gradient h-100 shadow-sm">
                <div className="card-body position-relative">
                  <span className="badge bg-white text-dark position-absolute top-0 end-0 m-2">QUIZ</span>

                  <div className="white-icon mb-3 d-flex align-items-center justify-content-center">
                    <i className="bi bi-volume-up fs-3 text-orange" />
                  </div>

                  <h5 className="fw-bold">Animal Sounds Quiz</h5>
                  <p className="small mb-3">Can you match animals with their sounds?</p>

                  <button className="btn btn-light w-100">
                    <i className="bi bi-play-fill me-2" /> Start Mini Quizzes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Activities */}
        <section>
          <div className="d-flex align-items-center gap-3 mb-3">
            <div className="badge bg-danger p-3 rounded-2">
              <i className="bi bi-palette text-white" />
            </div>
            <h3 className="h5 mb-0 text-purple fw-bold">Activities 🎨</h3>
          </div>

          <div className="row gy-4">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="card text-white activity-gradient h-100 shadow-sm">
                <div className="card-body position-relative">
                  <span className="badge bg-white text-dark position-absolute top-0 end-0 m-2">FUN</span>

                  <div className="white-icon mb-3 d-flex align-items-center justify-content-center">
                    <i className="bi bi-palette fs-3 text-pink" />
                  </div>

                  <h5 className="fw-bold">Color Matching</h5>
                  <p className="small mb-3">Match colors with objects</p>

                  <button className="btn btn-light w-100">
                    <i className="bi bi-play-fill me-2" /> Start Activity
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
