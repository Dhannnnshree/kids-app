// src/pages/ParentDashboard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState("all");
  const [totalActivities] = useState(0);
  const [completedActivities] = useState(0);
  const [totalMinutes] = useState(0);
  const [avgScore] = useState(0);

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
              <h1 className="h5 mb-0 text-white fw-bold">EduPlay Mindcare</h1>
              <small className="text-white-50">For happy smart kids</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <Link to="/" className="btn btn-sm btn-trans text-white">
              <i className="bi bi-house-door me-1" /> Home
            </Link>
            <button className="btn btn-sm btn-outline-light">
              <i className="bi bi-people me-1" /> Parent
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="container py-4">
        <div className="mb-3">
          <Link to="/" className="btn btn-outline-secondary">
            <i className="bi bi-arrow-left me-2" /> Back to Home
          </Link>
        </div>

        {/* Dashboard Header */}
        <div className="card mb-4 edu-card shadow-lg bg-transparent border-0">
          <div className="card-body d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h2 className="h4 mb-1 text-white fw-bold">Parent Dashboard 🏡</h2>
              <p className="mb-0 text-white-50">Track your child's learning journey</p>
            </div>
            <div className="min-w-200">
              <select
                value={selectedChild}
                onChange={(e) => setSelectedChild(e.target.value)}
                className="form-select bg-transparent text-white"
                style={{
                  minWidth: 200,
                  borderColor: "rgba(255,255,255,0.18)",
                  backdropFilter: "blur(4px)"
                }}
              >
                <option value="all">All Children</option>
                <option value="child1">Child 1</option>
                <option value="child2">Child 2</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card text-white edu-gradient h-100 bg-transparent border-0">
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <i className="bi bi-bar-chart fs-3 text-white-50" />
                  <span className="badge bg-white text-dark">Total</span>
                </div>
                <small className="text-white-50">Total Activities</small>
                <h3 className="mt-2">{totalActivities}</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card text-white quiz-gradient h-100 bg-transparent border-0">
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <i className="bi bi-check2-circle fs-3 text-white-50" />
                  <span className="badge bg-white text-dark">Done</span>
                </div>
                <small className="text-white-50">Completed</small>
                <h3 className="mt-2">{completedActivities}</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="card text-white activity-gradient h-100 bg-transparent border-0">
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <i className="bi bi-clock fs-3 text-white-50" />
                  <span className="badge bg-white text-dark">Time</span>
                </div>
                <small className="text-white-50">Minutes</small>
                <h3 className="mt-2">{totalMinutes}</h3>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div
              className="card text-white edu-gradient h-100 bg-transparent border-0"
              style={{ background: "linear-gradient(135deg,#f97316,#fb923c)" }}
            >
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <i className="bi bi-graph-up fs-3 text-white-50" />
                  <span className="badge bg-white text-dark">Score</span>
                </div>
                <small className="text-white-50">Avg Score</small>
                <h3 className="mt-2">{avgScore}%</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Charts placeholders */}
        <div className="row g-3 mb-4">
          <div className="col-12 col-lg-6">
            <div className="card p-4 bg-transparent border-0">
              <h5 className="text-white">Activities by Type</h5>
              <div className="d-flex flex-column align-items-center justify-content-center py-5">
                <div className="rounded-circle bg-light d-flex align-items-center justify-content-center mb-3" style={{ width: 80, height: 80 }}>
                  <i className="bi bi-bar-chart fs-2 text-muted" />
                </div>
                <p className="text-muted mb-1">No activity data yet</p>
                <small className="text-muted">Activities will appear once your child starts learning</small>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="card p-4 bg-transparent border-0">
              <h5 className="text-white">Section Distribution</h5>
              <div className="d-flex flex-column align-items-center justify-content-center py-5">
                <div className="rounded-circle bg-light d-flex align-items-center justify-content-center mb-3" style={{ width: 80, height: 80 }}>
                  <i className="bi bi-pie-chart fs-2 text-muted" />
                </div>
                <p className="text-muted mb-1">No section data yet</p>
                <small className="text-muted">Section breakdown will show here as progress is made</small>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="card p-4 text-center bg-transparent border-0">
          <div className="mb-3">
            <i className="bi bi-calendar-event fs-1 text-muted" />
          </div>
          <h5 className="mb-1 text-muted">No activities recorded yet</h5>
          <p className="text-muted mb-3">Start exploring lessons and games to see activity history here</p>
          <Link to="/" className="btn btn-success">Start Learning</Link>
        </div>
      </main>
    </div>
  );
}
