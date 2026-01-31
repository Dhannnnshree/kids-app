// src/pages/Entertainment/Entertainment3to6.jsx
import React from "react";
import { NavLink } from "react-router-dom";

export default function Entertainment3to6() {
  const miniGames = [
    { id: 1, title: "Color Pop", description: "Pop colorful bubbles and learn colors!", icon: "bi-palette", colorClass: "bg-pink-gradient", badge: "NEW" },
    { id: 2, title: "Shape Match", description: "Match shapes to complete the picture", icon: "bi-puzzle", colorClass: "bg-yellow-gradient" }
  ];

  const stories = [
    { id: 1, title: "The Little Red Hen", description: "A story about hard work and helping others", icon: "bi-book", colorClass: "bg-yellow-gradient" }
  ];

  const offlineActivities = [
    { id: 1, title: "Plant a Tree 🌱", description: "Plant a small seed/plant and take a photo!", icon: "bi-tree-fill", colorClass: "bg-green-gradient" },
    { id: 2, title: "Finger Painting", description: "Create a colorful finger painting", icon: "bi-brush", colorClass: "bg-teal-gradient" }
  ];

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
              <h1 className="h5 mb-0 text-white fw-bold">Entertainment Hub 🎮</h1>
              <small className="text-white-50">Playful activities for little ones</small>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            <NavLink to="/" className="btn btn-sm btn-white text-cyan fw-semibold"><i className="bi bi-house-door me-1" /> Home</NavLink>
            <NavLink to="/parent" className="btn btn-sm btn-trans text-white"><i className="bi bi-people me-1" /> Parent</NavLink>
          </div>
        </div>
      </header>

      <main className="container py-4">
        <div className="mb-3">
          <NavLink to="/" className="btn btn-outline-secondary"><i className="bi bi-arrow-left me-2" /> Back to Home</NavLink>
        </div>

        {/* header card */}
        <div className="card mb-4 p-4 bg-pink-gradient text-white shadow-lg">
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center gap-3">
              <div className="white-icon d-flex align-items-center justify-content-center">
                <i className="bi bi-controller fs-4 text-pink-500" />
              </div>
              <div>
                <h2 className="h4 mb-0">Entertainment Hub — Ages 3–6</h2>
                <p className="mb-0 text-white-50">Playful, colorful, and safe games</p>
              </div>
            </div>

            {/* Age nav */}
            <div>
              <div className="btn-group age-filter" role="group" aria-label="Age filters">
                <NavLink to="/entertainment" className={({isActive}) => `age-btn ${isActive ? "active" : "inactive"}`}>
                  <i className="bi bi-people-fill me-1" /> Ages 3-6
                </NavLink>
                <NavLink to="/entertainment/7-9" className={({isActive}) => `age-btn ${isActive ? "active" : "inactive"}`}>
                  <i className="bi bi-book me-1" /> Ages 7-9
                </NavLink>
                <NavLink to="/entertainment/10-12" className={({isActive}) => `age-btn ${isActive ? "active" : "inactive"}`}>
                  <i className="bi bi-target me-1" /> Ages 10-12
                </NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* Mini Games */}
        <section className="mb-5">
          <h4 className="mb-3">Mini Games 🎮</h4>
          <div className="row g-3">
            {miniGames.map(g => (
              <div key={g.id} className="col-12 col-md-6 col-lg-4">
                <div className={`card text-white ${g.colorClass} h-100`}>
                  <div className="card-body position-relative">
                    {g.badge && <span className="badge bg-white text-dark position-absolute top-0 end-0 m-2">{g.badge}</span>}
                    <div className="white-icon mb-3 d-flex align-items-center justify-content-center">
                      <i className={`bi ${g.icon} fs-3`} />
                    </div>
                    <h5 className="fw-bold">{g.title}</h5>
                    <p className="small">{g.description}</p>
                    <button className="btn btn-outline-light w-100 mt-3"><i className="bi bi-play-fill me-2" />Play Now!</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stories */}
        <section className="mb-5">
          <h4 className="mb-3">Stories 📚</h4>
          <div className="row g-3">
            {stories.map(s => (
              <div key={s.id} className="col-12 col-md-6 col-lg-4">
                <div className={`card text-white ${s.colorClass} h-100`}>
                  <div className="card-body">
                    <div className="white-icon mb-3 d-flex align-items-center justify-content-center">
                      <i className={`bi ${s.icon} fs-3`} />
                    </div>
                    <h5 className="fw-bold">{s.title}</h5>
                    <p className="small">{s.description}</p>
                    <button className="btn btn-outline-light w-100 mt-3"><i className="bi bi-volume-up me-2" />Listen</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Offline Activities */}
        <section>
          <h4 className="mb-3">Offline Activities 🎨</h4>
          <div className="row g-3">
            {offlineActivities.map(a => (
              <div key={a.id} className="col-12 col-md-6 col-lg-4">
                <div className={`card text-white ${a.colorClass} h-100`}>
                  <div className="card-body">
                    <div className="white-icon mb-3 d-flex align-items-center justify-content-center">
                      <i className={`bi ${a.icon} fs-3`} />
                    </div>
                    <h5 className="fw-bold">{a.title}</h5>
                    <p className="small">{a.description}</p>
                    <button className="btn btn-outline-light w-100 mt-3"><i className="bi bi-stars me-2" />Start Activity</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
