export default function DashboardPage() {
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
          maxWidth: 640,
          borderRadius: 24,
          padding: "2.2rem 2rem",
          background:
            "radial-gradient(circle at top, rgba(255,215,0,0.12), transparent 55%), #050509",
          boxShadow:
            "0 24px 60px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: "0.75rem" }}>
          Client area · Coming soon
        </h1>
        <p
          style={{
            margin: 0,
            opacity: 0.8,
            fontSize: "0.95rem",
            lineHeight: 1.7,
          }}
        >
          This is a placeholder for the private dashboard where private and
          business clients will monitor balances, positions, vault storage and
          recycling flows. Next steps: connect authentication, KYC/AML and live
          trading modules.
        </p>
      </section>
    </main>
  );
}