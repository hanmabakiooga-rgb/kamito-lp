"use client";

import Link from "next/link";

const latin = "var(--font-latin), 'Cormorant Garamond', serif";

export function Footer() {
  return (
    <footer
      style={{
        background: "#ffffff",
        borderTop: "1px solid var(--parchment)",
        padding: "48px 28px",
        textAlign: "center",
      }}
    >
      <Link
        href="/"
        style={{
          display: "inline-block",
          fontSize: "20px",
          fontWeight: 300,
          letterSpacing: "0.3em",
          color: "var(--stone)",
          marginBottom: "8px",
          textDecoration: "none",
        }}
      >
        KAMITO
      </Link>
      <div
        style={{
          fontFamily: latin,
          fontSize: "11px",
          letterSpacing: "0.15em",
          color: "var(--warm-mid)",
        }}
      >
        紙と、——
      </div>
      <div
        style={{
          fontFamily: latin,
          fontSize: "10px",
          letterSpacing: "0.1em",
          color: "var(--warm-mid)",
          marginTop: "32px",
          opacity: 0.5,
        }}
      >
        © 2025 KAMITO. All rights reserved.
      </div>
    </footer>
  );
}
