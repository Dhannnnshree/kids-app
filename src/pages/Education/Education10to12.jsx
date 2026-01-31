// src/pages/Education/Education10to12.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Education10to12() {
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
              <h1 className="h5 mb-0 text-white fw-bold">Education 10–12 years</h1>
              <small className="text-white-50">Advanced concepts & exam readiness</small>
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
            <NavLink to="/education/7-9" className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}><i className="bi bi-book me-1" /> Ages 7-9</NavLink>
            <NavLink to="/education/10-12" end className={({ isActive }) => `age-btn ${isActive ? "active" : "inactive"}`}><i className="bi bi-target me-1" /> Ages 10-12</NavLink>
          </div>
        </div>

        {/* Intro card */}
        <div className="card mb-4 edu-card shadow-lg bg-transparent border-0">
          <div className="card-body d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h2 className="h4 mb-1 text-white fw-bold">Age 10–12 Learning Path 🎓</h2>
              <p className="mb-0 text-white-50">Build strong subject foundations, practice problem-solving, and prepare for higher grades.</p>
            </div>
          </div>
        </div>

        {/* Sections */}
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
                  <li>Algebra: expressions, linear equations</li>
                  <li>Geometry: triangles, areas, theorems</li>
                  <li>Intro to ratios, percentages, and graphs</li>
                  <li>Problem-solving sets & practice tests</li>
                </ul>
                <button className="btn btn-sm btn-success w-100" disabled>Math modules coming soon</button>
              </div>
            </div>
          </div>

          {/* Science */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-lightning-charge-fill text-warning" />
                  Science (Physics / Chemistry / Biology)
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Basic physics concepts: force, motion, energy</li>
                  <li>Chemistry fundamentals: elements, mixtures, reactions</li>
                  <li>Biology: cells, classification, life processes</li>
                  <li>Simple experiments & concept quizzes</li>
                </ul>
                <button className="btn btn-sm btn-warning w-100" disabled>Science modules coming soon</button>
              </div>
            </div>
          </div>

          {/* English */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-book-half text-primary" />
                  English & Language Arts
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Reading comprehension & passage analysis</li>
                  <li>Grammar: tenses, sentence structure, punctuation</li>
                  <li>Vocabulary building & writing practice</li>
                  <li>Summary writing and short essays</li>
                </ul>
                <button className="btn btn-sm btn-primary w-100" disabled>English modules coming soon</button>
              </div>
            </div>
          </div>

          {/* Computer / ICT */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-laptop text-info" />
                  Computer / ICT Basics
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Computer fundamentals & safe internet use</li>
                  <li>Intro to block coding and logic</li>
                  <li>Simple projects: create a presentation, stories</li>
                  <li>Digital literacy & problem-solving tasks</li>
                </ul>
                <button className="btn btn-sm btn-info w-100" disabled>Computer modules coming soon</button>
              </div>
            </div>
          </div>

          {/* Study Skills & Exam Prep */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-clipboard2-check-fill text-secondary" />
                  Study Skills & Exam Prep
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Time management & study planners</li>
                  <li>How to make notes & revise effectively</li>
                  <li>Practice tests with answer explanations</li>
                  <li>Tips for school exams and competitive prep</li>
                </ul>
                <button className="btn btn-sm btn-secondary w-100" disabled>Prep modules coming soon</button>
              </div>
            </div>
          </div>

          {/* Career Awareness */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 shadow border-0">
              <div className="card-body">
                <h5 className="card-title d-flex align-items-center gap-2">
                  <i className="bi bi-person-lines-fill text-muted" />
                  Career Awareness & Next Steps
                </h5>
                <ul className="small text-muted mb-3">
                  <li>Overview of subjects & subject choices</li>
                  <li>Simple career role-play and interest quizzes</li>
                  <li>How to choose streams: Science/Commerce/Arts</li>
                  <li>Study path ideas and short guidance notes</li>
                </ul>
                <button className="btn btn-sm btn-dark w-100" disabled>Guidance coming soon</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
