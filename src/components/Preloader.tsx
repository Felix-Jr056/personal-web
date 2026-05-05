"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [loaded, setLoaded] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setLoaded(true);
      const hideTimer = setTimeout(() => setHidden(true), 700);
      return () => clearTimeout(hideTimer);
    }, 1400);
    return () => clearTimeout(fadeTimer);
  }, []);

  if (hidden) return null;

  return (
    <div className={`preloader${loaded ? " fade-out" : ""}`}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          textAlign: "center",
          padding: "0 24px",
          fontFamily: 'var(--font-body)',
          color: "rgb(255, 255, 255)",
        }}
      >
        {/* Top label */}
        <span
          style={{
            fontSize: 12,
            textTransform: "uppercase",
            letterSpacing: "0.4em",
            color: "rgba(255, 255, 255, 0.55)",
          }}
        >
          Portfolio · 2026
        </span>

        {/* Big name lockup */}
        <div style={{ position: "relative" }}>
          <h1
            style={{
              fontSize: "clamp(56px, 12vw, 140px)",
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: "-0.04em",
              color: "rgb(255, 255, 255)",
              margin: 0,
              fontFamily: 'var(--font-display)',
            }}
          >
            Yunxiao
            <br />
            <span style={{ fontStyle: "italic", opacity: 0.85 }}>DU</span>
          </h1>

          {/* Decorative line */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: -16,
              width: 80,
              height: 1,
              backgroundColor: "rgba(255, 255, 255, 0.4)",
              transform: "translateX(-50%)",
            }}
          />
        </div>

        {/* Roles */}
        <div
          style={{
            fontSize: "clamp(11px, 1.4vw, 13px)",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.7)",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px 24px",
            justifyContent: "center",
            marginTop: 24,
          }}
        >
          <span>The Nomad</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>Photographer</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>Designer</span>
          <span style={{ opacity: 0.4 }}>·</span>
          <span>Nature Explorer</span>
        </div>

        {/* Loading bar */}
        <div
          style={{
            marginTop: 48,
            width: 200,
            height: 1,
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div className="preloader-bar" />
        </div>

        <span
          style={{
            fontSize: 11,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.5)",
          }}
        >
          Loading
        </span>
      </div>
    </div>
  );
}
