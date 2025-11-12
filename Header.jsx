import React from "react";

function Header() {
  return (
    <header style={{ background: "#2c3e50", color: "white", padding: "12px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}>
        <h1 style={{ fontSize: "1.25rem", margin: 0 }}>My Tuition Center</h1>
        <nav>
          <a href="#about" style={{ color: "white", margin: "0 10px", fontSize: "0.95rem" }}>About Us</a>
          <a href="#teachers" style={{ color: "white", margin: "0 10px", fontSize: "0.95rem" }}>Teachers</a>
          <a href="#contact" style={{ color: "white", margin: "0 10px", fontSize: "0.95rem" }}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
