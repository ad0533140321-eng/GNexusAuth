import Link from "next/link";

export default function SignupPage() {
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
          width: "100%",
          maxWidth: 520,
          borderRadius: 24,
          padding: "2.2rem 2rem",
          background:
            "radial-gradient(circle at top, rgba(255,215,0,0.12), transparent 55%), #050509",
          boxShadow:
            "0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        <header style={{ marginBottom: "1.8rem", textAlign: "center" }}>
          <p
            style={{
              fontSize: "0.8rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,215,0,0.9)",
              margin: 0,
              marginBottom: "0.6rem",
            }}
          >
            Onboarding
          </p>
          <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
            Open your Gold Nexus account
          </h1>
          <p
            style={{
              margin: "0.4rem 0 0",
              opacity: 0.75,
              fontSize: "0.9rem",
            }}
          >
            Start as an individual or business. Verification and KYC are added
            later in the process.
          </p>
        </header>

        <form
          style={{
            display: "grid",
            gap: "1rem",
          }}
        >
          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                marginBottom: "0.25rem",
              }}
            >
              Account type
            </label>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
                fontSize: "0.88rem",
              }}
            >
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.4rem 0.8rem",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.22)",
                  cursor: "pointer",
                }}
              >
                <input type="radio" name="accountType" defaultChecked />
                <span>Individual</span>
              </label>
              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.4rem 0.8rem",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.22)",
                  cursor: "pointer",
                }}
              >
                <input type="radio" name="accountType" />
                <span>Business</span>
              </label>
            </div>
          </div>

          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                marginBottom: "0.25rem",
              }}
            >
              Full name / Legal entity
            </label>
            <input
              type="text"
              required
              placeholder="Your full name or company name"
              style={{
                width: "100%",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(5,5,9,0.9)",
                padding: "0.75rem 1rem",
                color: "#f5f5f5",
                fontSize: "0.95rem",
              }}
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                marginBottom: "0.25rem",
              }}
            >
              Email
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              style={{
                width: "100%",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(5,5,9,0.9)",
                padding: "0.75rem 1rem",
                color: "#f5f5f5",
                fontSize: "0.95rem",
              }}
            />
          </div>

          <div style={{ textAlign: "left" }}>
            <label
              style={{
                display: "block",
                fontSize: "0.85rem",
                marginBottom: "0.25rem",
              }}
            >
              Password
            </label>
            <input
              type="password"
              required
              placeholder="Create a strong password"
              style={{
                width: "100%",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(5,5,9,0.9)",
                padding: "0.75rem 1rem",
                color: "#f5f5f5",
                fontSize: "0.95rem",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "0.6rem",
              borderRadius: 999,
              border: "none",
              padding: "0.85rem 1.6rem",
              background:
                "linear-gradient(135deg, #f5d66b, #f1b534, #f3e0a0)",
              color: "#1b1305",
              fontWeight: 600,
              fontSize: "0.95rem",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Create account
          </button>
        </form>

        <p
          style={{
            marginTop: "1.4rem",
            fontSize: "0.85rem",
            opacity: 0.8,
            textAlign: "center",
          }}
        >
          Already have an account?{" "}
          <Link href="/login" style={{ color: "rgba(255,215,0,0.95)" }}>
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}