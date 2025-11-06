import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
    >
      <section
        style={{
          maxWidth: 960,
          width: "100%",
          borderRadius: 24,
          padding: "2.5rem 2rem",
          background:
            "radial-gradient(circle at top left, rgba(255,215,0,0.12), transparent 60%), #050509",
          boxShadow:
            "0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        <header style={{ marginBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                border: "2px solid rgba(255,215,0,0.8)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
              }}
            >
              GN
            </div>
            <div>
              <h1
                style={{
                  margin: 0,
                  fontSize: "1.8rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Gold Nexus
              </h1>
              <p
                style={{
                  margin: 0,
                  opacity: 0.8,
                  fontSize: "0.9rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.16em",
                }}
              >
                Global Gold Intelligence
              </p>
            </div>
          </div>
        </header>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2.2fr) minmax(0, 1.6fr)",
            gap: "2rem",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "0.9rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(255,215,0,0.9)",
                margin: 0,
                marginBottom: "0.75rem",
              }}
            >
              Mike · Founder of Gold Nexus
            </p>
            <h2
              style={{
                margin: 0,
                fontSize: "2.1rem",
                lineHeight: 1.2,
                marginBottom: "1rem",
              }}
            >
              One autonomous hub for
              <span style={{ color: "rgba(255,215,0,0.95)" }}>
                {" "}
                trading, investing & recycling gold
              </span>{" "}
              worldwide.
            </h2>
            <p
              style={{
                margin: 0,
                opacity: 0.85,
                fontSize: "0.98rem",
                lineHeight: 1.7,
                maxWidth: 520,
              }}
            >
              Gold Nexus connects private investors, professional traders and
              recycling partners into a single, automated infrastructure
              operating from the United States and serving the world.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.9rem",
                marginTop: "1.8rem",
              }}
            >
              <Link href="/signup">
                <button
                  style={{
                    borderRadius: 999,
                    border: "none",
                    padding: "0.85rem 1.6rem",
                    background:
                      "linear-gradient(135deg, #f5d66b, #f1b534, #f3e0a0)",
                    color: "#1b1305",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    cursor: "pointer",
                  }}
                >
                  Open account
                </button>
              </Link>
              <Link href="/login">
                <button
                  style={{
                    borderRadius: 999,
                    padding: "0.82rem 1.5rem",
                    background: "transparent",
                    border: "1px solid rgba(245,245,245,0.24)",
                    color: "#f5f5f5",
                    fontSize: "0.95rem",
                    cursor: "pointer",
                  }}
                >
                  Log in
                </button>
              </Link>
            </div>
          </div>

          <div
            style={{
              borderRadius: 24,
              padding: "1.8rem 1.6rem",
              background:
                "radial-gradient(circle at top, rgba(255,215,0,0.16), transparent 65%), rgba(12,10,20,0.96)",
              border: "1px solid rgba(255,255,255,0.06)",
              display: "grid",
              gap: "1.2rem",
              alignContent: "start",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "1.15rem",
                marginBottom: "0.5rem",
              }}
            >
              Autonomous modules
            </h3>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "grid",
                gap: "0.75rem",
                fontSize: "0.92rem",
              }}
            >
              <li>
                <strong>Live gold pricing engine</strong>
                <br />
                Real-time feeds powering trading, investment and recycling
                flows.
              </li>
              <li>
                <strong>Global logistics & insured shipping</strong>
                <br />
                Integrated partners for delivery, vault storage and tracking.
              </li>
              <li>
                <strong>Specialized human escalation only</strong>
                <br />
                AI handles routine, while insurance, shipping and vault leaders
                solve exceptions.
              </li>
              <li>
                <strong>Multi-language experience</strong>
                <br />
                English, Spanish, French, Arabic and Chinese at launch.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}