// src/pages/Education/Education7to9.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Education7to9() {
  return (
    <div className="min-vh-100 site-bg">
      {/* Header */}
      <header className="py-3 header-gradient shadow-sm">
        <div className="container d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <div className="logo-pill d-flex align-items-center justify-content-center">
              <i className="bi bi-stars fs-4 text-purple" />
            </div>
            <div>
              <h1 className="h5 mb-0 text-white fw-bold">Education 7–9 years</h1>
              <small className="text-white-50">Concepts with practice</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <NavLink to="/" className="btn btn-sm btn-trans text-white"><i className="bi bi-house-door me-1" /> Home</NavLink>
            <NavLink to="/parent" className="btn btn-sm btn-outline-light btn-trans"><i className="bi bi-people me-1" /> Parent</NavLink>
          </div>
        </div>
      </header>

      <main className="container py-4">
        <div className="mb-3">
          <NavLink to="/education" className="btn btn-outline-secondary"><i className="bi bi-arrow-left me-2" /> Back to Education</NavLink>
        </div>

        {/* Age Navigation */}
        <div className="mb-4">
          <div className="btn-group age-filter" role="group" aria-label="Age filters">
            <NavLink to="/education" className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}><i className="bi bi-people-fill me-1" /> Ages 3-6</NavLink>
            <NavLink to="/education/7-9" end className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}><i className="bi bi-book me-1" /> Ages 7-9</NavLink>
            <NavLink to="/education/10-12" className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}><i className="bi bi-target me-1" /> Ages 10-12</NavLink>
          </div>
        </div>

        {/* Intro card */}
        <div className="card mb-4 edu-card shadow-lg bg-transparent border-0">
          <div className="card-body d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h2 className="h4 mb-1 text-white fw-bold">Age 7–9 Learning Path 📘</h2>
              <p className="mb-0 text-white-50">Strengthen core subjects with short lessons, examples, and quizzes.</p>
            </div>
          </div>
        </div>

        {/* Content sections */}
        <div className="row g-3">
          {/* Mathematics */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-calculator-fill text-success" />
                  Mathematics
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Addition & subtraction word problems</li>
                  <li>Basic multiplication tables</li>
                  <li>Introduction to division</li>
                  <li>Practice quizzes with scores</li>
                </ul>
                <button className="btn btn-sm btn-success w-100" disabled>Math activities coming soon</button>
              </div>
            </div>
          </div>

          {/* English */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-pen text-primary" />
                  English & Reading
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Short reading passages</li>
                  <li>Comprehension questions</li>
                  <li>Vocabulary and spellings</li>
                  <li>Fill-in-the-blanks practice</li>
                </ul>
                <button className="btn btn-sm btn-primary w-100" disabled>English activities coming soon</button>
              </div>
            </div>
          </div>

          {/* Science */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-bezier text-warning" />
                  Science & Environment
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Living and non-living things</li>
                  <li>Plants, animals, and habitats</li>
                  <li>Simple experiments (idea-based)</li>
                  <li>True/False and MCQ quizzes</li>
                </ul>
                <button className="btn btn-sm btn-warning w-100" disabled>Science activities coming soon</button>
              </div>
            </div>
          </div>

          {/* Life skills */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-people text-info" />
                  Life Skills & Values
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Teamwork and helping others</li>
                  <li>Time management basics (school/home)</li>
                  <li>Responsibility and honesty stories</li>
                  <li>Scenario-based questions</li>
                </ul>
                <button className="btn btn-sm btn-info w-100" disabled>Life skills activities coming soon</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
