import React from "react";

function Banner() {
  const containerStyle = {
    position: "relative",
    width: "100%",
    /* Let the image determine height; cap to 60vh to avoid overly tall banners */
    height: "auto",
    maxHeight: "160vh",
    overflow: "hidden",
  };

  const imgStyle = {
    /* Responsive image: width 100% and auto height so container grows with image */
    position: "relative",
    width: "100%",
    height: "auto",
    objectFit: "cover",
    display: "block",
  };

  const overlayStyle = {
    position: "absolute",
    inset: 0,
    zIndex: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    textAlign: "center",
    padding: "0 12px",
    fontSize: "1.1rem",
    fontWeight: 600,
    textShadow: "0 2px 6px rgba(0,0,0,0.6)",
    pointerEvents: "none",
  };

  const dimLayerStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.35))",
    zIndex: 1,
  };

  return (
    <div style={containerStyle}>
      {/* Image loaded from the provided URL; it will determine the banner height */}
      <img
        src="https://static.panthi.lk/addImages/tuition-classes-1742202006.webp"
        alt="Tutoring banner"
        style={imgStyle}
        loading="lazy"
      />
      <div style={dimLayerStyle} />
      <div style={overlayStyle}>
        <p style={{ margin: 0 }}>Quality Education for Every Student</p>
      </div>
    </div>
  );
}

export default Banner;
