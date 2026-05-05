"use client";

import { useState } from "react";
import { subProjects } from "@/data/projects";

interface Props {
  onProjectClick: (slug: string) => void;
}

export function SubProjects({ onProjectClick }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="other-works"
      className="page-section"
      style={{
        backgroundColor: "rgb(1, 28, 75)",
        color: "rgb(255, 255, 255)",
        fontFamily: "var(--font-body)",
        position: "relative",
      }}
    >
      <div className="page-inner">
        <div className="section-header" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
          <div>
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-title)",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.25em",
                color: "rgba(255, 255, 255, 0.7)",
                marginBottom: 16,
              }}
            >
              Other Works · 04 — 09
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 700,
                color: "rgb(255, 255, 255)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Selected Studies &amp; Sketches
            </h2>
          </div>
          <p
            style={{
              maxWidth: 360,
              fontSize: 14,
              color: "rgba(255, 255, 255, 0.7)",
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            Shorter exercises and side-projects — single-aspect studies, furniture, and concept
            systems that round out the practice.
          </p>
        </div>

        <div className="sub-card-grid">
          {subProjects.map((p, i) => (
            <article
              key={p.slug}
              className="sub-project-card"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onProjectClick(p.slug)}
              style={{
                position: "relative",
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: `1px solid ${hovered === i ? p.accent : "rgba(255, 255, 255, 0.1)"}`,
                borderRadius: 4,
                overflow: "hidden",
                cursor: "pointer",
                transition: "transform 0.4s ease, border-color 0.4s ease",
                transform: hovered === i ? "translateY(-6px)" : "translateY(0)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 3",
                  background: p.bg,
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    fontFamily: "var(--font-title)",
                    fontSize: "clamp(24px, 3vw, 32px)",
                    fontWeight: 700,
                    color: "rgba(255, 255, 255, 0.95)",
                    letterSpacing: "0.02em",
                    lineHeight: 1,
                    textShadow: "0 2px 8px rgba(0,0,0,0.3)",
                  }}
                >
                  {p.code}
                </span>

                <span
                  style={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    fontFamily: "var(--font-display)",
                    fontSize: 14,
                    color: hovered === i ? p.accent : "rgba(255, 255, 255, 0.6)",
                    background: "rgba(0,0,0,0.4)",
                    padding: "4px 10px",
                    borderRadius: 999,
                    letterSpacing: "0.05em",
                    transition: "color 0.4s ease",
                  }}
                >
                  {p.number}
                </span>

                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    opacity: hovered === i ? 1 : 0,
                    transition: "opacity 0.4s ease",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-title)",
                    fontSize: 13,
                    textTransform: "uppercase",
                    letterSpacing: "0.25em",
                    color: "white",
                  }}
                >
                  Read More →
                </div>
              </div>

              <div style={{ padding: "20px 20px 24px" }}>
                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-title)",
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: p.accent,
                    fontWeight: 600,
                    marginBottom: 8,
                    transition: "color 0.4s ease",
                  }}
                >
                  {p.category}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: 26,
                    fontWeight: 700,
                    color: "rgb(255, 255, 255)",
                    margin: 0,
                    marginBottom: 8,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255, 255, 255, 0.7)",
                    lineHeight: 1.45,
                    margin: 0,
                  }}
                >
                  {p.brief}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
