"use client";

import { useState, useCallback } from "react";
import Link from "next/link";

const latin = "var(--font-latin), 'Cormorant Garamond', serif";

const lines = [
  { id: "haku", label: "haku", sub: "活版印刷" },
  { id: "en", label: "en", sub: "ダイカット" },
  { id: "kiza", label: "kiza", sub: "箔押し" },
] as const;

export function Navigation() {
  const [linesOpen, setLinesOpen] = useState(false);

  const open = useCallback(() => setLinesOpen(true), []);
  const close = useCallback(() => setLinesOpen(false), []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px 28px",
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(200,200,200,0.5)",
        transition: "background 300ms",
      }}
    >
      <Link
        href="/"
        style={{
          fontSize: "18px",
          fontWeight: 300,
          letterSpacing: "0.25em",
          color: "var(--ink)",
          textDecoration: "none",
        }}
      >
        KAMITO
        <span
          style={{
            color: "var(--warm-mid)",
            fontSize: "12px",
            letterSpacing: "0.15em",
            marginLeft: "6px",
          }}
        >
          紙と、
        </span>
      </Link>
      <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        {/* Lines dropdown */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={open}
          onMouseLeave={close}
        >
          <button
            onClick={() => setLinesOpen((v) => !v)}
            style={{
              fontFamily: latin,
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--stone)",
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            Lines
            <span
              style={{
                display: "inline-block",
                fontSize: "8px",
                transition: "transform 200ms",
                transform: linesOpen ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              ▾
            </span>
          </button>
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 12px)",
              right: 0,
              background: "rgba(255,255,255,0.96)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(200,200,200,0.5)",
              borderRadius: "2px",
              padding: "8px 0",
              minWidth: "160px",
              opacity: linesOpen ? 1 : 0,
              pointerEvents: linesOpen ? "auto" : "none",
              transform: linesOpen ? "translateY(0)" : "translateY(-4px)",
              transition: "opacity 200ms, transform 200ms",
            }}
          >
            {lines.map((line) => (
              <Link
                key={line.id}
                href={`/products/${line.id}`}
                onClick={close}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "10px 16px",
                  textDecoration: "none",
                  transition: "background 150ms",
                }}
              >
                <span
                  style={{
                    fontFamily: latin,
                    fontSize: "14px",
                    fontWeight: 300,
                    letterSpacing: "0.18em",
                    color: "var(--charcoal)",
                  }}
                >
                  {line.label}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 300,
                    letterSpacing: "0.06em",
                    color: "var(--warm-mid)",
                  }}
                >
                  {line.sub}
                </span>
              </Link>
            ))}
          </div>
        </div>

        <Link
          href="/about"
          style={{
            fontFamily: latin,
            fontSize: "12px",
            fontWeight: 400,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--stone)",
            textDecoration: "none",
          }}
        >
          About
        </Link>
        <Link
          href="/#sample"
          style={{
            fontFamily: latin,
            fontSize: "12px",
            fontWeight: 400,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--copper)",
            textDecoration: "none",
          }}
        >
          サンプルを見る
        </Link>
      </div>
    </nav>
  );
}
