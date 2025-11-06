export const metadata = {
  title: "Gold Nexus",
  description: "Global autonomous platform for gold trading, investment and recycling.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          backgroundColor: "#050509",
          color: "#f5f5f5",
        }}
      >
        {children}
      </body>
    </html>
  );
}