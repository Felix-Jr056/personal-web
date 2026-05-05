export function ContactFooter() {
  return (
    <footer
      id="contact"
      className="page-section"
      style={{
        backgroundColor: "rgb(226, 229, 230)",
        color: "rgb(1, 28, 75)",
        fontFamily: 'var(--font-body)',
        paddingBottom: 40,
      }}
    >
      <div className="page-inner">
        <div className="footer-grid">
          {/* Left: large CTA */}
          <div>
            <span
              style={{
                display: "block",
                fontSize: 12,
                textTransform: "uppercase",
                letterSpacing: "0.25em",
                color: "rgb(31, 46, 99)",
                opacity: 0.7,
                marginBottom: 24,
              }}
            >
              Get in touch
            </span>
            <h2
              style={{
                fontSize: "clamp(48px, 8vw, 88px)",
                fontWeight: 700,
                lineHeight: 0.95,
                color: "rgb(1, 28, 75)",
                margin: 0,
                marginBottom: 32,
                letterSpacing: "-0.03em",
                fontFamily: 'var(--font-display)',
              }}
            >
              Let&apos;s build
              <br />
              something good.
            </h2>
            <a
              href="mailto:dyx20020506@yahoo.com"
              style={{
                display: "inline-block",
                fontSize: "clamp(18px, 2vw, 24px)",
                color: "rgb(1, 28, 75)",
                textDecoration: "underline",
                textUnderlineOffset: 6,
                fontWeight: 400,
                wordBreak: "break-word",
              }}
            >
              dyx20020506@yahoo.com →
            </a>
          </div>

          {/* Right: contact grid */}
          <div className="footer-meta-grid">
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "rgb(31, 46, 99)",
                  opacity: 0.6,
                  marginBottom: 8,
                }}
              >
                Phone
              </span>
              <a
                href="tel:+8618501140905"
                style={{ fontSize: 16, color: "rgb(1, 28, 75)", textDecoration: "none" }}
              >
                +86 18501140905
              </a>
            </div>
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "rgb(31, 46, 99)",
                  opacity: 0.6,
                  marginBottom: 8,
                }}
              >
                Studio
              </span>
              <span style={{ fontSize: 16, color: "rgb(1, 28, 75)", lineHeight: 1.4 }}>
                UW GIX · Seattle &amp;
                <br />
                Ningbo, China
              </span>
            </div>
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "rgb(31, 46, 99)",
                  opacity: 0.6,
                  marginBottom: 8,
                }}
              >
                Address
              </span>
              <span style={{ fontSize: 16, color: "rgb(1, 28, 75)", lineHeight: 1.4 }}>
                199 Taikang East Road
                <br />
                Ningbo, China · 315000
              </span>
            </div>
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                  color: "rgb(31, 46, 99)",
                  opacity: 0.6,
                  marginBottom: 8,
                }}
              >
                Currently
              </span>
              <span style={{ fontSize: 16, color: "rgb(1, 28, 75)", lineHeight: 1.4 }}>
                TECHIN 510 · Sp 26
                <br />
                Open to collaborations
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
            fontSize: 13,
            color: "rgb(31, 46, 99)",
            opacity: 0.7,
          }}
        >
          <span>© 2026 Yunxiao Du · Felix · All work shown is property of the author.</span>
          <span style={{ letterSpacing: "0.15em", textTransform: "uppercase" }}>
            2026 — Integrative Industrial Design Portfolio
          </span>
        </div>
      </div>
    </footer>
  );
}
