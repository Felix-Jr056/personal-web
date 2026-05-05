"use client";

import { useEffect, useState } from "react";
import { mainProjects } from "@/data/projects";

interface Props {
  onProjectClick: (slug: string) => void;
}

// Three blocks — each is a main project, with parallax depth + position
const blocks = [
  { project: mainProjects[0], top: 0,           left: "4%",   width: "26%", aspectRatio: "3 / 4", depth: 0.08  },
  { project: mainProjects[1], top: "8%",        right: 0,     width: "32%", aspectRatio: "5 / 4", depth: 0.04  },
  { project: mainProjects[2], bottom: 0,        left: "14%",  width: "34%", aspectRatio: "4 / 3", depth: -0.06 },
];

export function HeroIntro({ onProjectClick }: Props) {
  const [scrollY, setScrollY] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      style={{
        minHeight: "100vh",
        backgroundColor: "rgb(226, 229, 230)",
        position: "relative",
        overflow: "hidden",
        fontFamily: 'var(--font-body)',
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top bar */}
      <div
        className="top-bar"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          zIndex: 5,
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <a
          href="/"
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "rgb(1, 28, 75)",
            letterSpacing: "0.1em",
            textDecoration: "none",
          }}
        >
          Portfolio
        </a>

        <nav
          style={{
            display: "flex",
            gap: "clamp(20px, 3vw, 40px)",
            fontSize: 13,
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            color: "rgb(1, 28, 75)",
            flexWrap: "wrap",
          }}
        >
          <a href="#main-projects" style={{ color: "rgb(1, 28, 75)", textDecoration: "none" }}>
            Featured
          </a>
          <a href="#other-works" style={{ color: "rgb(1, 28, 75)", textDecoration: "none" }}>
            Other Works
          </a>
          <a href="#contact" style={{ color: "rgb(1, 28, 75)", textDecoration: "none" }}>
            Contact
          </a>
        </nav>
      </div>

      {/* Main hero content */}
      <div
        className="hero-padding"
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          width: "100%",
        }}
      >
        <div className="hero-grid">
          {/* Left: text */}
          <div style={{ position: "relative", zIndex: 3 }}>
            <span
              style={{
                display: "block",
                fontSize: 13,
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "rgb(31, 46, 99)",
                marginBottom: 24,
                opacity: 0.7,
              }}
            >
              2026 · Integrative Industrial Design Portfolio
            </span>

            <h1
              className="hero-name"
              style={{
                fontWeight: 700,
                color: "rgb(1, 28, 75)",
                margin: 0,
                marginBottom: 28,
                letterSpacing: "-0.03em",
                fontFamily: 'var(--font-display)',
              }}
            >
              Yunxiao
              <br />
              DU
            </h1>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px 28px",
                fontSize: 18,
                color: "rgb(31, 46, 99)",
                marginBottom: 40,
                fontWeight: 300,
              }}
            >
              <span className="role-pill">The Nomad</span>
              <span className="role-pill">Photographer</span>
              <span className="role-pill">Designer</span>
              <span className="role-pill">Nature Explorer</span>
            </div>

            <p
              style={{
                maxWidth: 480,
                fontSize: 17,
                fontWeight: 300,
                color: "rgb(31, 46, 99)",
                lineHeight: 1.55,
                margin: 0,
                marginBottom: 40,
              }}
            >
              I&apos;m Felix — a product design and engineering student at UW GIX, working across
              physical and digital prototyping. My practice spans industrial design, interactive
              systems, and field research, with a focus on objects that are sustainable, ergonomic,
              and quietly opinionated.
            </p>

            <a
              href="mailto:dyx20020506@yahoo.com"
              style={{
                fontSize: 14,
                color: "rgb(31, 46, 99)",
                textDecoration: "underline",
                textUnderlineOffset: 4,
              }}
            >
              dyx20020506@yahoo.com
            </a>
          </div>

          {/* Right: visual stage — 3 floating project blocks + canvas ball video */}
          <div className="hero-visual" style={{ position: "relative", height: 560, width: "100%" }}>
            {blocks.map((b, i) => {
              const project = b.project;
              if (!project) return null;
              const isHovered = hovered === i;
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => onProjectClick(project.slug)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  aria-label={`Open ${project.title}`}
                  style={{
                    position: "absolute",
                    top: b.top,
                    left: b.left,
                    right: b.right,
                    bottom: b.bottom,
                    width: b.width,
                    aspectRatio: b.aspectRatio,
                    background: project.bg,
                    border: "1px solid rgba(245, 245, 245, 0.12)",
                    borderRadius: 4,
                    overflow: "hidden",
                    padding: 0,
                    cursor: "pointer",
                    transform: `translateY(${scrollY * b.depth}px) scale(${isHovered ? 1.04 : 1})`,
                    transition:
                      "transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.3s ease",
                    boxShadow: isHovered
                      ? "0 24px 64px rgba(0,0,0,0.28)"
                      : "0 6px 20px rgba(0,0,0,0.14)",
                    zIndex: isHovered ? 5 : i + 1,
                  }}
                >
                  {/* Bottom gradient for legibility */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 45%, transparent 70%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Project number top-left */}
                  <span
                    style={{
                      position: "absolute",
                      top: 14,
                      left: 16,
                      fontFamily: "var(--font-title)",
                      fontSize: 11,
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.9)",
                      textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                    }}
                  >
                    {project.number}
                  </span>

                  {/* Project code bottom-left */}
                  <span
                    style={{
                      position: "absolute",
                      bottom: 14,
                      left: 16,
                      fontFamily: "var(--font-title)",
                      fontSize: "clamp(16px, 1.6vw, 22px)",
                      fontWeight: 700,
                      color: project.accent,
                      letterSpacing: "0.04em",
                      textShadow: "0 2px 12px rgba(0,0,0,0.6)",
                      lineHeight: 1.05,
                    }}
                  >
                    {project.code}
                  </span>

                  {/* Hover reveal: "Open →" */}
                  <span
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      fontFamily: "var(--font-title)",
                      fontSize: 11,
                      letterSpacing: "0.25em",
                      textTransform: "uppercase",
                      color: "white",
                      backgroundColor: "rgba(0,0,0,0.6)",
                      padding: "8px 14px",
                      borderRadius: 999,
                      opacity: isHovered ? 1 : 0,
                      transition: "opacity 0.3s ease",
                      pointerEvents: "none",
                    }}
                  >
                    Open →
                  </span>
                </button>
              );
            })}

            {/* Centred canvas ball video — sits BEHIND the project blocks */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "min(72%, 400px)",
                aspectRatio: "10 / 9",
                zIndex: 0,
                overflow: "hidden",
                pointerEvents: "none",
              }}
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  opacity: 0.95,
                  border: "none",
                  outline: "none",
                  // Blend the video's white background into the grey page —
                  // only the dark line-art of the ball remains visible, so
                  // there is no rectangular edge to read as a "border".
                  mixBlendMode: "multiply",
                }}
              >
                <source src="/videos/canvas.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className="bottom-strip"
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 12,
          textTransform: "uppercase",
          letterSpacing: "0.2em",
          color: "rgb(31, 46, 99)",
          opacity: 0.7,
          position: "relative",
          zIndex: 4,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <span>Ningbo · 199 Taikang East Road · 315000</span>
        <span>+86 18501140905</span>
        <span>Scroll to explore ↓</span>
      </div>
    </section>
  );
}
