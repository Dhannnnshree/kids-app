// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Education3to6 from "./pages/Education/Education3to6";
import Education7to9 from "./pages/Education/Education7to9";
import Education10to12 from "./pages/Education/Education10to12";

import ParentDashboard from "./pages/ParentDashboard";

import Entertainment3to6 from "./pages/Entertainment/Enetrtainment3to6";
import Entertainment7to9 from "./pages/Entertainment/Entertainment7to9";
import Entertainment10to12 from "./pages/Entertainment/Entertainment9to12";

import MentalSupport3to6 from "./pages/MentalSupport/MentalSupport3to6";
import MentalSupport7to9 from "./pages/MentalSupport/MentalSupport7to9";
import MentalSupport10to12 from "./pages/MentalSupport/MentalSupport10to12";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp"; // ✅ ADDED

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/parent" element={<ParentDashboard />} />
      <Route path="/education" element={<Education3to6 />} />
      <Route path="/education/7-9" element={<Education7to9 />} />
      <Route path="/education/10-12" element={<Education10to12 />} />
      {/* 10-12 */}
      <Route path="/entertainment" element={<Entertainment3to6 />} />
      <Route path="/entertainment/7-9" element={<Entertainment7to9 />} />
      <Route path="/entertainment/10-12" element={<Entertainment10to12 />} />
      {/* Mental Support grouping */}
      <Route
        path="/mental-support"
        element={<Navigate to="/mental-support-3-6" replace />}
      />
      <Route path="/mental-support-3-6" element={<MentalSupport3to6 />} />
      <Route path="/mental-support-7-9" element={<MentalSupport7to9 />} />
      <Route path="/mental-support-10-12" element={<MentalSupport10to12 />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} /> {/* ✅ FIXED */}
      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
