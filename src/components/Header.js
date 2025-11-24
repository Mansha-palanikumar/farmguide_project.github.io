import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Header() {
  // dark mode stored in localStorage
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("farm_dark") === "1";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.style.background = dark ? "#071427" : "#f3f7f4";
    localStorage.setItem("farm_dark", dark ? "1" : "0");
  }, [dark]);

  const headerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 20px",
    background: dark ? "#183b2d" : "#2e7d32",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 999,
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
  };

  const navStyle = { display: "flex", gap: 18, alignItems: "center", fontSize: 15 };

  return (
    <header style={headerStyle}>
      <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }}>
        <Logo />
      </Link>

      <nav style={navStyle}>
        <Link to="/home" style={{ color: "white" }}>Home</Link>
        <Link to="/login" style={{ color: "white" }}>Login</Link>
        <Link to="/signup" style={{ color: "white" }}>Signup</Link>

        <button
          onClick={() => setDark((d) => !d)}
          style={{
            marginLeft: 8,
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.12)",
            padding: "6px 10px",
            color: "white",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          {dark ? "Dark" : "Light"}
        </button>
      </nav>
    </header>
  );
}
