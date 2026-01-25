import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./Login/Login";
import Signup from "./Signup/Signup";

function App() {
  return (
    <BrowserRouter basename="/farmguide_project">
      <Routes>

        {/* DEFAULT: open Login page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
