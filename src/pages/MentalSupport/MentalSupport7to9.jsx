// src/MentalSupport/MentalSupport7to9.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowLeft, Pencil, FlaskConical, Heart, Dices, Sprout, Guitar, Lightbulb } from "lucide-react";
import "./mental-support.css";

export default function MentalSupport7to9() {
  const activities = [
    { title: "Art Journal", description: "Express yourself through art and writing!", icon: Pencil, bg: "linear-gradient(135deg,#ffdbe9,#ffd0f0)" },
    { title: "Science Fun", description: "Try cool experiments at home!", icon: FlaskConical, bg: "linear-gradient(135deg,#dbeafe,#c7ddff)" },
    { title: "Yoga & Mindfulness", description: "Practice calming exercises!", icon: Heart, bg: "linear-gradient(135deg,#f3e8ff,#ecd6ff)" },
    { title: "Board Games", description: "Play fun games with family!", icon: Dices, bg: "linear-gradient(135deg,#fff7d6,#ffedb8)" },
    { title: "Garden Helper", description: "Grow plants and watch them flourish!", icon: Sprout, bg: "linear-gradient(135deg,#dff7e6,#c8f3cf)" },
    { title: "Music Maker", description: "Create your own songs and rhythms!", icon: Guitar, bg: "linear-gradient(135deg,#e6eaff,#d6dfff)" }
  ];

  return (
    <div className="ms-page">
      <header className="ms-header">
        <div className="ms-container">
          <div className="text-center mb-3">
            <h1 className="ms-title"><Sparkles size={36} color="#fff" />Mental Support ❤️</h1>
            <p className="ms-sub">Your safe space to feel happy, healthy, and amazing! 🌈</p>
          </div>

          <div className="ms-age-pills">
            <Link to="/mental-support-3-6" className="text-decoration-none"><button className="ms-pill ms-pill--ghost">🌟 3-6 years</button></Link>
            <button className="ms-pill ms-pill--active">😊 7-9 years</button>
            <Link to="/mental-support-10-12" className="text-decoration-none"><button className="ms-pill ms-pill--ghost">⭐ 10-12 years</button></Link>
          </div>
        </div>
      </header>

      <main className="ms-main">
        <div className="ms-container">
          <div className="ms-back">
            <Link to="/" className="btn btn-light border-0 ms-0"><ArrowLeft size={16} className="me-2" />Back to Menu</Link>
          </div>

          <div className="ms-card">
            <div className="text-center mb-4">
              <div style={{ width:80, height:80, borderRadius:18, background:"linear-gradient(135deg,#dbeafe,#c7ddff)", display:"inline-flex", alignItems:"center", justifyContent:"center" }}>
                <FlaskConical size={36} color="#2563eb" />
              </div>
              <h2 className="mt-3" style={{ fontWeight:900 }}>Fun Activities</h2>
              <p style={{ color:"#6b7280", fontWeight:600 }}>Choose an activity to boost your mood!</p>
            </div>

            <div className="row g-3">
              {activities.map((act) => (
                <div className="col-12 col-md-6 col-lg-4" key={act.title}>
                  <div className="p-3 ms-activity" style={{ background: act.bg }}>
                    <div className="text-center">
                      <div className="ms-icon-wrap" style={{ background:"#fff" }}>
                        <act.icon size={36} color="#374151" />
                      </div>
                    </div>
                    <div className="text-center mt-3">
                      <h5 className="ms-act-title">{act.title}</h5>
                      <p className="ms-act-desc">{act.description}</p>
                      <button className="btn ms-try-btn">
                        <Sparkles size={14} className="me-1" />
                        Try It Now!
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="ms-remember mt-4">
              <Lightbulb size={22} color="#f59e0b" />
              <h4 style={{marginTop:8, fontWeight:800}}>💡 Remember!</h4>
              <p style={{margin:0, color:"#374151"}}>Every activity helps you grow stronger and happier. Try something new today!</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
