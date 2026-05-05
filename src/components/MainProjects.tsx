"use client";

import { useState } from "react";
import { mainProjects } from "@/data/projects";

interface Props {
  onProjectClick: (slug: string) => void;
}

export function MainProjects({ onProjectClick }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="main-projects"
      className="page-section"
      style={{
        backgroundColor: "rgb(226, 229, 230)",
        fontFamily: "var(--font-body)",
        position: "relative",
      }}
    >
      <div className="page-inner">
        {/* Section header */}
        <div className="section-header" style={{ borderColor: "rgb(31, 46, 99)" }}>
          <div>
            <span
              style={{
                display: "block",
                fontFamily: "var(--font-title)",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.25em",
                color: "rgb(31, 46, 99)",
                opacity: 0.7,
                marginBottom: 16,
              }}
            >
              Featured · 01 — 03
            </span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(40px, 6vw, 64px)",
                fontWeight: 700,
                color: "rgb(1, 28, 75)",
                lineHeight: 0.95,
                letterSpacing: "-0.02em",
                margin: 0,
              }}
            >
              Main Projects
            </h2>
          </div>
          <p
            style={{
              maxWidth: 380,
              fontSize: 15,
              color: "rgb(31, 46, 99)",
              lineHeight: 1.5,
              opacity: 0.8,
              margin: 0,
            }}
          >
            Three deep, multi-week investigations across product, optical, and interactive design
            — each carried from research through prototype to physical or working model.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          {mainProjects.map((p, i) => (
            <article
              key={p.slug}
              className="main-card-grid main-project-card"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onProjectClick(p.slug)}
              style={{
                transform: hovered === i ? "translateX(8px)" : "translateX(0)",
              }}
            >
              {/* Meta column */}
              <div className="meta-col">
                <div
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(48px, 5vw, 64px)",
                    fontWeight: 700,
                    color: hovered === i ? p.accent : "rgb(31, 46, 99)",
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    transition: "color 0.4s ease",
                    marginBottom: 16,
                  }}
                >
                  {p.number}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-title)",
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: "rgb(31, 46, 99)",
                    opacity: 0.7,
                    lineHeight: 1.6,
                  }}
                >
                  <div>{p.duration}</div>
                  <div>{p.type}</div>
                </div>
              </div>

              {/* Text column */}
              <div className="text-col">
                <div className="meta-inline">
                  <span style={{ color: p.accent, fontWeight: 600 }}>{p.number}</span>
                  <span>{p.duration}</span>
                  <span>{p.type}</span>
                </div>

                <span
                  style={{
                    display: "block",
                    fontFamily: "var(--font-title)",
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: "0.25em",
                    color: p.accent,
                    fontWeight: 600,
                    marginBottom: 12,
                  }}
                >
                  {p.category}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(36px, 4.5vw, 56px)",
                    fontWeight: 700,
                    color: "rgb(1, 28, 75)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.03em",
                    margin: 0,
                    marginBottom: 8,
                  }}
                >
                  {p.title}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: "rgb(31, 46, 99)",
                    opacity: 0.7,
                    margin: 0,
                    marginBottom: 20,
                    fontStyle: "italic",
                  }}
                >
                  {p.subtitle}
                </p>
                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.55,
                    color: "rgb(31, 46, 99)",
                    margin: 0,
                    marginBottom: 20,
                  }}
                >
                  {p.brief}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                  {p.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "6px 12px",
                        fontFamily: "var(--font-title)",
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: "0.1em",
                        color: "rgb(31, 46, 99)",
                        border: "1px solid rgba(31, 46, 99, 0.3)",
                        borderRadius: 999,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {/* Click prompt */}
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: "var(--font-title)",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: p.accent,
                    fontWeight: 600,
                    marginTop: 8,
                    transform: hovered === i ? "translateX(6px)" : "translateX(0)",
                    transition: "transform 0.3s ease",
                  }}
                >
                  Read Case Study →
                </span>
              </div>

              {/* Visual */}
              <div
                style={{
                  position: "relative",
                  aspectRatio: "4 / 3",
                  background: p.bg,
                  overflow: "hidden",
                  borderRadius: 4,
                  transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
                  transform: hovered === i ? "scale(1.02)" : "scale(1)",
                  width: "100%",
                }}
              >
                {/* Bottom gradient overlay for code text legibility */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.15) 35%, transparent 60%)",
                    pointerEvents: "none",
                  }}
                />

                <span
                  style={{
                    position: "absolute",
                    bottom: "8%",
                    left: "6%",
                    fontFamily: "var(--font-title)",
                    fontSize: "clamp(40px, 7vw, 88px)",
                    fontWeight: 700,
                    color: p.accent,
                    letterSpacing: "0.02em",
                    lineHeight: 0.9,
                    opacity: hovered === i ? 1 : 0.92,
                    transition: "opacity 0.4s ease, transform 0.5s ease",
                    transform: hovered === i ? "translateY(-4px)" : "translateY(0)",
                    textShadow: "0 4px 24px rgba(0,0,0,0.4)",
                  }}
                >
                  {p.code}
                </span>

                <div
                  style={{
                    position: "absolute",
                    top: "6%",
                    right: "6%",
                    fontFamily: "var(--font-title)",
                    fontSize: 12,
                    textTransform: "uppercase",
                    letterSpacing: "0.2em",
                    color: "rgba(255,255,255,0.85)",
                    opacity: hovered === i ? 1 : 0,
                    transform: hovered === i ? "translateX(0)" : "translateX(8px)",
                    transition: "opacity 0.4s ease, transform 0.4s ease",
                  }}
                >
                  Open →
                </div>

                <div style={{ position: "absolute", top: 0, left: "33.33%", width: 1, height: "100%", backgroundColor: "rgba(255,255,255,0.05)" }} />
                <div style={{ position: "absolute", top: 0, left: "66.66%", width: 1, height: "100%", backgroundColor: "rgba(255,255,255,0.05)" }} />
                <div style={{ position: "absolute", top: "50%", left: 0, width: "100%", height: 1, backgroundColor: "rgba(255,255,255,0.05)" }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
