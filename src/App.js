import React from "react";
import { HashRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Login/Login";
import Signup from "./Signup/Signup";
import Home from "./pages/Home";
import RiceGuide from "./pages/RiceGuide";

function App() {
  return (
    <HashRouter>
      <Routes>
        {/* Default */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Home */}
        <Route path="/home" element={<Home />} />

        {/* Guides */}
        <Route path="/guide/rice" element={<RiceGuide />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
