import React from "react";

/**
 * AnimatedBackground
 * - wraps children with a moving background image (parallax-like)
 * - accepts `overlay` to darken the image for readability
 */
export default function AnimatedBackground({ children, overlay = "rgba(0,0,0,0.45)" }) {
  const containerStyle = {
    minHeight: "100vh",
    width: "100%",
    overflowX: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    // background image (stable Unsplash/Pexels image)
    backgroundImage:
      "url('https://images.pexels.com/photos/1643607/pexels-photo-1643607.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
  };

  const movingLayer = {
    position: "absolute",
    inset: 0,
    backgroundImage:
      "url('https://images.pexels.com/photos/2804327/pexels-photo-2804327.jpeg')",
    backgroundRepeat: "repeat-x",
    backgroundSize: "cover",
    opacity: 0.09,
    animation: "moveBg 60s linear infinite",
    filter: "blur(0.8px)",
  };

  const overlayStyle = {
    position: "absolute",
    inset: 0,
    background: overlay,
  };

  const contentStyle = {
    position: "relative",
    zIndex: 4,
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div style={containerStyle}>
      <style>
        {`
          @keyframes moveBg {
            0% { background-position: 0 0; }
            100% { background-position: 2000px 0; }
          }
        `}
      </style>

      <div style={movingLayer} aria-hidden="true" />
      <div style={overlayStyle} />
      <div style={contentStyle}>{children}</div>
    </div>
  );
}
