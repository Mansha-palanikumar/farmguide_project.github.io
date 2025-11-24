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
    <div
      style={{
        height: "100vh",
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/previews/031/696/054/non_2x/sprawling-agricultural-farm-featuring-fields-of-crops-ai-generated-photo.jpg')",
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
          color: "#fff",
          boxShadow: "0 4px 30px rgba(0,0,0,0.3)",
          textAlign: "center",
        }}
      >
        <h2>Create Account</h2>

        <form onSubmit={submit}>
          <input
            placeholder="Full Name"
            onChange={(e) => setF({ ...f, name: e.target.value })}
            required
            style={inp}
          />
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
          <button style={btn}>Signup</button>
        </form>

        <p style={{ marginTop: 14 }}>
          Already have an account? <Link to="/login">Login</Link>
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
