import Link from "next/link";

export default function LoginPage() {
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
          maxWidth: 480,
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
            Secure access
          </p>
          <h1 style={{ margin: 0, fontSize: "1.6rem" }}>Sign in to Gold Nexus</h1>
          <p
            style={{
              margin: "0.4rem 0 0",
              opacity: 0.75,
              fontSize: "0.9rem",
            }}
          >
            Private & business clients use the same secure entry point.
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
              placeholder="Enter your password"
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
            Continue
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
          No account yet?{" "}
          <Link href="/signup" style={{ color: "rgba(255,215,0,0.95)" }}>
            Open an account
          </Link>
        </p>
      </section>
    </main>
  );
}