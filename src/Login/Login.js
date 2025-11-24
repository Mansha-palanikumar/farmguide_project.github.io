import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [f, setF] = useState({ email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("farm_users") || "[]");
    const found = users.find(
      (u) => u.email === f.email && u.password === f.password
    );
    if (!found) return alert("Invalid login details");
    localStorage.setItem("farm_user", JSON.stringify(found));
    nav("/home");
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage:
          "url('https://wallpaperaccess.com/full/3587055.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 400,
          padding: 35,
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          borderRadius: 18,
          color: "#0e0d0dff",
          boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: 10 }}>Welcome Back</h2>
        <form onSubmit={submit}>
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setF({ ...f, email: e.target.value })}
            required
            style={inp}
          />
          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setF({ ...f, password: e.target.value })}
            required
            style={inp}
          />
          <button style={btn}>Login</button>
        </form>
        <p style={{ marginTop: 14 }}>
          No account? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}

const inp = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "12px",
  border: "none",
  outline: "none",
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "linear-gradient(90deg,#00c6ff,#0072ff)",
  color: "#fff",
  border: "none",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "bold",
};
