import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("farm_users") || "[]");
    users.push(f);
    localStorage.setItem("farm_users", JSON.stringify(users));
    alert("Account Created!");
    nav("/login");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>

        {/* 🔥 SHINY SIGNUP ICON */}
        <div style={iconWrapper}>
          <i className="fa fa-user-plus" style={iconStyle}></i>
        </div>

        <h2 style={title}>Create Account</h2>

        <form onSubmit={submit}>
          <input
            placeholder="Full Name"
            required
            onChange={(e) => setF({ ...f, name: e.target.value })}
            style={inputStyle}
          />

          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setF({ ...f, email: e.target.value })}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setF({ ...f, password: e.target.value })}
            style={inputStyle}
          />

          <button style={buttonStyle}>Signup</button>
        </form>

        <p style={text}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const pageStyle = {
  height: "100vh",
  backgroundImage:
    "url('https://img.freepik.com/premium-photo/green-leafy-plants-field-with-virtual-data-overlay_464863-15512.jpg')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const cardStyle = {
  width: 500,
  padding: 45,
  background:
    "linear-gradient(145deg, rgba(0,20,30,0.85), rgba(0,0,0,0.75))",
  backdropFilter: "blur(18px)",
  borderRadius: 24,
  boxShadow:
    "0 0 0 1px rgba(0,255,225,0.18), 0 20px 60px rgba(0,255,225,0.18)",
  textAlign: "center",
};

const iconWrapper = {
  width: 68,
  height: 68,
  margin: "0 auto 18px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background:
    "linear-gradient(135deg, rgba(0,255,225,0.25), rgba(0,180,160,0.15))",
  boxShadow:
    "0 0 0 1px rgba(0,255,225,0.35), 0 0 25px rgba(0,255,225,0.45)",
};

const iconStyle = {
  fontSize: 30,
  color: "#00ffe1",
  filter: "drop-shadow(0 0 6px rgba(0,255,225,0.6))",
};

const title = {
  fontSize: 28,
  marginBottom: 20,
  color: "#eafffb",
};

const inputStyle = {
  width: "100%",
  padding: "16px",
  marginBottom: "16px",
  borderRadius: "14px",
  border: "1px solid rgba(0,255,225,0.25)",
  outline: "none",
  fontSize: "16px",
  background: "rgba(0,0,0,0.45)",
  color: "#eafffb",
};

const buttonStyle = {
  width: "100%",
  padding: "16px",
  background: "linear-gradient(135deg,#00ffe1,#00c6ff)",
  color: "#001c1a",
  border: "none",
  borderRadius: "16px",
  fontWeight: "bold",
  fontSize: "18px",
  cursor: "pointer",
  boxShadow: "0 8px 30px rgba(0,255,225,0.45)",
};

const text = {
  marginTop: 16,
  fontSize: 15,
  color: "#eafffb",
};

