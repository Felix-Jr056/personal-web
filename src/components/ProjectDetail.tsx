"use client";

import { useEffect } from "react";
import { getProjectBySlug } from "@/data/projects";

interface Props {
  slug: string | null;
  onClose: () => void;
}

export function ProjectDetail({ slug, onClose }: Props) {
  const project = getProjectBySlug(slug);
  const isOpen = Boolean(project);

  // Lock body scroll while open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.55)",
          backdropFilter: "blur(4px)",
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.4s ease",
          zIndex: 100,
        }}
      />

      {/* Slide-in panel */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          height: "100vh",
          width: "min(720px, 100vw)",
          backgroundColor: "rgb(226, 229, 230)",
          color: "rgb(1, 28, 75)",
          fontFamily: "var(--font-body)",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
          zIndex: 101,
          overflowY: "auto",
          boxShadow: isOpen ? "-20px 0 60px rgba(0,0,0,0.25)" : "none",
        }}
      >
        {project ? (
          <div>
            {/* Header — visual band */}
            <div
              style={{
                position: "relative",
                aspectRatio: "16 / 9",
                background: project.bg,
                overflow: "hidden",
              }}
            >
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                style={{
                  position: "absolute",
                  top: 24,
                  right: 24,
                  zIndex: 5,
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.3)",
                  backgroundColor: "rgba(0,0,0,0.4)",
                  color: "white",
                  cursor: "pointer",
                  fontSize: 22,
                  lineHeight: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background-color 0.2s, transform 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.7)";
                  e.currentTarget.style.transform = "rotate(90deg)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "rgba(0,0,0,0.4)";
                  e.currentTarget.style.transform = "rotate(0deg)";
                }}
              >
                ×
              </button>

              {/* Project number top-left */}
              <span
                style={{
                  position: "absolute",
                  top: 24,
                  left: 32,
                  fontSize: 14,
                  fontFamily: "var(--font-title)",
                  textTransform: "uppercase",
                  letterSpacing: "0.25em",
                  color: "rgba(255,255,255,0.7)",
                  zIndex: 5,
                }}
              >
                Project {project.number} · {project.tier === "main" ? "Featured" : "Selected Work"}
              </span>

              {/* Big code at bottom */}
              <span
                style={{
                  position: "absolute",
                  bottom: 28,
                  left: 32,
                  fontSize: "clamp(48px, 7vw, 88px)",
                  fontWeight: 700,
                  color: project.accent,
                  letterSpacing: "0.02em",
                  lineHeight: 0.9,
                  fontFamily: "var(--font-title)",
                }}
              >
                {project.code}
              </span>

              {/* Decorative grid */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "33.33%",
                  width: 1,
                  height: "100%",
                  backgroundColor: "rgba(255,255,255,0.06)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "66.66%",
                  width: 1,
                  height: "100%",
                  backgroundColor: "rgba(255,255,255,0.06)",
                }}
              />
            </div>

            {/* Body content */}
            <div style={{ padding: "48px clamp(28px, 5vw, 56px)" }}>
              <span
                style={{
                  display: "block",
                  fontSize: 11,
                  fontFamily: "var(--font-title)",
                  textTransform: "uppercase",
                  letterSpacing: "0.25em",
                  color: project.accent,
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                {project.category}
              </span>

              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(40px, 5vw, 56px)",
                  fontWeight: 700,
                  lineHeight: 0.95,
                  letterSpacing: "-0.02em",
                  margin: 0,
                  marginBottom: 8,
                }}
              >
                {project.title}
              </h2>

              <p
                style={{
                  fontSize: 16,
                  fontStyle: "italic",
                  color: "rgb(31, 46, 99)",
                  opacity: 0.7,
                  margin: 0,
                  marginBottom: 28,
                }}
              >
                {project.subtitle}
              </p>

              {/* Meta row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 16,
                  padding: "16px 0",
                  borderTop: "1px solid rgba(31, 46, 99, 0.2)",
                  borderBottom: "1px solid rgba(31, 46, 99, 0.2)",
                  marginBottom: 32,
                }}
              >
                <MetaCell label="Duration" value={project.duration} />
                <MetaCell label="Type" value={project.type} />
                <MetaCell label="Context" value={project.context} />
              </div>

              {/* Brief */}
              <p
                style={{
                  fontSize: 18,
                  lineHeight: 1.5,
                  color: "rgb(1, 28, 75)",
                  margin: 0,
                  marginBottom: 24,
                  fontWeight: 500,
                }}
              >
                {project.brief}
              </p>

              {/* Long description */}
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: "rgb(31, 46, 99)",
                  margin: 0,
                  marginBottom: 40,
                }}
              >
                {project.longDescription}
              </p>

              {/* Features */}
              <SectionTitle accent={project.accent}>Key Features</SectionTitle>
              <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 40 }}>
                {project.features.map((f, i) => (
                  <div
                    key={i}
                    style={{
                      paddingLeft: 16,
                      borderLeft: `2px solid ${project.accent}`,
                    }}
                  >
                    <h4
                      style={{
                        fontFamily: "var(--font-title)",
                        fontSize: 16,
                        fontWeight: 600,
                        color: "rgb(1, 28, 75)",
                        margin: 0,
                        marginBottom: 6,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {f.title}
                    </h4>
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.55,
                        color: "rgb(31, 46, 99)",
                        margin: 0,
                      }}
                    >
                      {f.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Process */}
              <SectionTitle accent={project.accent}>Process</SectionTitle>
              <ol
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 40px 0",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  counterReset: "step",
                }}
              >
                {project.process.map((step, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: 16,
                      fontSize: 14,
                      color: "rgb(31, 46, 99)",
                      lineHeight: 1.5,
                      counterIncrement: "step",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-title)",
                        fontSize: 11,
                        letterSpacing: "0.15em",
                        color: project.accent,
                        fontWeight: 600,
                        minWidth: 28,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              {/* Tools */}
              <SectionTitle accent={project.accent}>Tools &amp; Methods</SectionTitle>
              <div
                style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 40 }}
              >
                {project.tools.map((t) => (
                  <span
                    key={t}
                    style={{
                      padding: "6px 14px",
                      fontSize: 12,
                      fontFamily: "var(--font-title)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgb(31, 46, 99)",
                      border: "1px solid rgba(31, 46, 99, 0.3)",
                      borderRadius: 999,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Tags */}
              <SectionTitle accent={project.accent}>Tags</SectionTitle>
              <div
                style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}
              >
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "6px 14px",
                      fontSize: 12,
                      fontFamily: "var(--font-title)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: project.accent,
                      backgroundColor: `${project.accent}1A`,
                      border: `1px solid ${project.accent}40`,
                      borderRadius: 4,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Footer note */}
              <div
                style={{
                  marginTop: 48,
                  paddingTop: 24,
                  borderTop: "1px solid rgba(31, 46, 99, 0.2)",
                  fontSize: 12,
                  fontFamily: "var(--font-title)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "rgb(31, 46, 99)",
                  opacity: 0.6,
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 8,
                }}
              >
                <span>Press ESC to close</span>
                <span>Yunxiao Du · {project.code}</span>
              </div>
            </div>
          </div>
        ) : null}
      </aside>
    </>
  );
}

function SectionTitle({ children, accent }: { children: React.ReactNode; accent: string }) {
  return (
    <h3
      style={{
        fontFamily: "var(--font-title)",
        fontSize: 11,
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.3em",
        color: accent,
        margin: 0,
        marginBottom: 16,
      }}
    >
      {children}
    </h3>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span
        style={{
          display: "block",
          fontSize: 10,
          fontFamily: "var(--font-title)",
          textTransform: "uppercase",
          letterSpacing: "0.25em",
          color: "rgb(31, 46, 99)",
          opacity: 0.5,
          marginBottom: 4,
        }}
      >
        {label}
      </span>
      <span style={{ fontSize: 14, color: "rgb(1, 28, 75)", lineHeight: 1.3 }}>{value}</span>
    </div>
  );
}
