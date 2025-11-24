import React from "react";

/**
 * Logo - small component to show app logo + text
 * You can replace the inline SVG with your own PNG by placing it in public/logo.png and using <img src="/logo.png" />
 */
export default function Logo({ compact }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {/* simple SVG farm-style badge */}
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <rect x="1" y="3" width="22" height="6" rx="2" fill="#2e7d32" />
        <path d="M2 12c4-3 6-3 10 0 4-3 6-3 10 0v7H2v-7z" fill="#66bb6a"/>
      </svg>

      <div style={{ color: "white", fontWeight: 700, fontSize: compact ? 16 : 18 }}>
        <span style={{ color: "#e6fffa" }}>Farm</span>
        <span style={{ color: "#fff", marginLeft: 4 }}>Guide</span>
      </div>
    </div>
  );
}
