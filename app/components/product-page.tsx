"use client";

import { useReveal } from "./use-reveal";
import { Navigation } from "./navigation";
import { Footer } from "./footer";
import Link from "next/link";
import type { LineInfo } from "../products/line-data";

const latin = "var(--font-latin), 'Cormorant Garamond', serif";

function Eyebrow({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <div
      data-reveal
      style={{
        fontFamily: latin,
        fontSize: "11px",
        fontWeight: 400,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color: color || "var(--copper)",
        marginBottom: "32px",
      }}
    >
      {children}
    </div>
  );
}

function SectionTitle({
  children,
  color,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <h2
      data-reveal
      style={{
        fontSize: "clamp(24px, 6vw, 36px)",
        fontWeight: 300,
        letterSpacing: "0.12em",
        lineHeight: 1.4,
        marginBottom: "24px",
        color: color || "inherit",
      }}
    >
      {children}
    </h2>
  );
}

export function ProductPage({ line }: { line: LineInfo }) {
  useReveal();

  const isDark = line.heroBg !== "#f5f0e8";

  return (
    <>
      <Navigation />

      {/* 1. Hero */}
      <section
        style={{
          paddingTop: "clamp(100px, 16vw, 160px)",
          paddingBottom: "clamp(64px, 12vw, 120px)",
          paddingLeft: "28px",
          paddingRight: "28px",
          background: line.heroBg,
          color: line.heroTextColor,
        }}
      >
        <div style={{ maxWidth: "540px", margin: "0 auto" }}>
          <div
            data-reveal
            style={{
              fontFamily: latin,
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: line.priceColor,
              marginBottom: "40px",
            }}
          >
            {line.heroSub}
          </div>
          <h1
            data-reveal
            data-delay="80"
            style={{
              fontFamily: latin,
              fontSize: "clamp(48px, 14vw, 80px)",
              fontWeight: 300,
              letterSpacing: "0.2em",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            {line.name}
          </h1>
          <p
            data-reveal
            data-delay="160"
            style={{
              fontSize: "clamp(16px, 4vw, 20px)",
              fontWeight: 300,
              letterSpacing: "0.14em",
              lineHeight: 1.7,
              opacity: 0.85,
            }}
          >
            {line.tagline}
          </p>

          {/* Hero placeholder visual */}
          <div
            data-reveal
            data-delay="240"
            style={{
              marginTop: "clamp(40px, 8vw, 72px)",
              width: "100%",
              aspectRatio: "16 / 9",
              background: isDark
                ? `linear-gradient(135deg, ${line.heroBg} 0%, rgba(255,255,255,0.06) 100%)`
                : `linear-gradient(135deg, ${line.heroBg} 0%, rgba(0,0,0,0.04) 100%)`,
              border: isDark
                ? "1px solid rgba(255,255,255,0.08)"
                : "1px solid rgba(0,0,0,0.06)",
              borderRadius: "2px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: latin,
                fontSize: "13px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                opacity: 0.3,
              }}
            >
              visual
            </span>
          </div>
        </div>
      </section>

      {/* 2. 紹介テキスト + 価格・仕様 */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 28px",
          background: "#ffffff",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>About This Line</Eyebrow>
          <p
            data-reveal
            style={{
              fontSize: "15px",
              fontWeight: 300,
              lineHeight: 2.2,
              letterSpacing: "0.07em",
              color: "var(--stone)",
              marginBottom: "56px",
            }}
          >
            {line.description}
          </p>

          <div
            data-reveal
            style={{
              width: "32px",
              height: "1px",
              background: "var(--parchment)",
              marginBottom: "56px",
            }}
          />

          <Eyebrow>Specs &amp; Pricing</Eyebrow>
          <div
            data-reveal
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "12px",
              marginBottom: "32px",
            }}
          >
            <span
              style={{
                fontFamily: latin,
                fontSize: "clamp(28px, 7vw, 40px)",
                fontWeight: 300,
                letterSpacing: "0.1em",
                color: line.priceColor,
              }}
            >
              {line.price}
            </span>
            <span
              style={{
                fontSize: "12px",
                fontWeight: 300,
                letterSpacing: "0.06em",
                color: "var(--warm-mid)",
              }}
            >
              税抜
            </span>
          </div>

          <table
            data-reveal
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <tbody>
              {line.specs.map((spec) => (
                <tr key={spec.label}>
                  <td
                    style={{
                      padding: "14px 0",
                      borderBottom: "var(--bd-light)",
                      fontFamily: latin,
                      fontSize: "11px",
                      fontWeight: 400,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--warm-mid)",
                      verticalAlign: "top",
                      width: "100px",
                    }}
                  >
                    {spec.label}
                  </td>
                  <td
                    style={{
                      padding: "14px 0",
                      borderBottom: "var(--bd-light)",
                      fontSize: "13px",
                      fontWeight: 300,
                      letterSpacing: "0.06em",
                      lineHeight: 1.7,
                      color: "var(--charcoal)",
                    }}
                  >
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 制作プロセス */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 28px",
          background: "var(--ivory)",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>Process</Eyebrow>
          <SectionTitle color="var(--charcoal)">制作の流れ</SectionTitle>

          <div
            data-reveal
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "40px",
            }}
          >
            {line.process.map((step, i) => (
              <div key={step.title}>
                {i > 0 && (
                  <div
                    style={{
                      width: "1px",
                      height: "24px",
                      background: "var(--parchment)",
                      marginLeft: "21px",
                    }}
                  />
                )}
                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    alignItems: "flex-start",
                    padding: "24px 0",
                  }}
                >
                  <div
                    style={{
                      fontFamily: latin,
                      fontSize: "32px",
                      fontWeight: 300,
                      letterSpacing: "0.05em",
                      color: "var(--parchment)",
                      lineHeight: 1,
                      minWidth: "44px",
                      paddingTop: "2px",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 400,
                        letterSpacing: "0.08em",
                        color: "var(--charcoal)",
                        marginBottom: "8px",
                        lineHeight: 1.5,
                      }}
                    >
                      {step.title}
                    </div>
                    <p
                      style={{
                        fontSize: "13px",
                        fontWeight: 300,
                        lineHeight: 1.9,
                        letterSpacing: "0.06em",
                        color: "var(--stone)",
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 仕上がりギャラリー */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 0",
          background: isDark ? "var(--ink)" : "#ffffff",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto", padding: "0 28px" }}>
          <Eyebrow color={isDark ? "var(--copper)" : undefined}>
            Gallery
          </Eyebrow>
          <SectionTitle color={isDark ? "var(--ivory)" : "var(--charcoal)"}>
            仕上がりイメージ
          </SectionTitle>
        </div>

        <div
          data-reveal
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "2px",
            marginTop: "40px",
            maxWidth: "640px",
            marginLeft: "auto",
            marginRight: "auto",
            padding: "0 28px",
          }}
        >
          {line.gallery.map((item, i) => (
            <div
              key={i}
              style={{
                aspectRatio: i === 0 ? "2 / 1" : "1",
                background: item.bg,
                position: "relative",
                overflow: "hidden",
                gridColumn: i === 0 ? "1 / -1" : undefined,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    border: `1px solid ${item.accent}`,
                    borderRadius: "50%",
                    opacity: 0.4,
                  }}
                />
                <span
                  style={{
                    fontFamily: latin,
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: item.accent,
                    opacity: 0.5,
                  }}
                >
                  {item.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ご注文の流れ */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 28px",
          background: "var(--ivory)",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>How to Order</Eyebrow>
          <SectionTitle color="var(--charcoal)">ご注文の流れ</SectionTitle>

          <div
            data-reveal
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: "40px",
            }}
          >
            {[
              {
                title: "サンプルセットを注文する",
                desc: "まず¥1,500のサンプルセット（4枚）で紙の質感を確かめてください。30日以内の本発注でサンプル代は全額還元されます。",
              },
              {
                title: "ラインと仕様を決定",
                desc: `${line.name}ラインの中から、用紙・加工・仕上げの仕様を決定します。迷われた場合はご相談ください。`,
              },
              {
                title: "デザインデータを入稿",
                desc: "完成したデザインデータをお送りください。データチェック後、納期と最終見積もりをご連絡します。",
              },
              {
                title: "製造・お届け",
                desc: "羽車（大阪・堺）にて丁寧に製造。完成後、直接お届けします。",
              },
            ].map((step, i) => (
              <div key={step.title}>
                {i > 0 && (
                  <div
                    style={{
                      width: "1px",
                      height: "24px",
                      background: "var(--parchment)",
                      marginLeft: "21px",
                    }}
                  />
                )}
                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    alignItems: "flex-start",
                    padding: "24px 0",
                  }}
                >
                  <div
                    style={{
                      fontFamily: latin,
                      fontSize: "32px",
                      fontWeight: 300,
                      letterSpacing: "0.05em",
                      color: "var(--parchment)",
                      lineHeight: 1,
                      minWidth: "44px",
                      paddingTop: "2px",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: "15px",
                        fontWeight: 400,
                        letterSpacing: "0.08em",
                        color: "var(--charcoal)",
                        marginBottom: "8px",
                        lineHeight: 1.5,
                      }}
                    >
                      {step.title}
                    </div>
                    <p
                      style={{
                        fontSize: "13px",
                        fontWeight: 300,
                        lineHeight: 1.9,
                        letterSpacing: "0.06em",
                        color: "var(--stone)",
                      }}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section
        style={{
          padding: "clamp(80px, 14vw, 140px) 28px",
          background: "var(--charcoal)",
        }}
      >
        <div style={{ maxWidth: "440px", margin: "0 auto" }}>
          <h2
            data-reveal
            style={{
              fontSize: "clamp(24px, 6vw, 36px)",
              fontWeight: 300,
              letterSpacing: "0.14em",
              lineHeight: 1.6,
              color: "var(--ivory)",
              marginBottom: "16px",
            }}
          >
            まず、触れてみてください。
          </h2>
          <p
            data-reveal
            style={{
              fontSize: "13px",
              fontWeight: 300,
              letterSpacing: "0.08em",
              lineHeight: 2.0,
              color: "var(--warm-mid)",
              marginBottom: "40px",
            }}
          >
            サンプルセットには{line.name}の実物が含まれています。
            <br />
            画面では伝わらない質感を、指先で確かめてください。
          </p>
          <div
            data-reveal
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <Link
              href="/order"
              style={{
                display: "block",
                width: "100%",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "13px",
                fontWeight: 300,
                letterSpacing: "0.15em",
                textAlign: "center",
                background: "var(--copper)",
                color: "var(--ivory)",
                border: "none",
                borderRadius: "2px",
                padding: "16px 24px",
                textDecoration: "none",
                transition: "background 200ms",
              }}
            >
              サンプルを注文する — ¥1,500
            </Link>
            <Link
              href="/about"
              style={{
                display: "block",
                width: "100%",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "13px",
                fontWeight: 300,
                letterSpacing: "0.15em",
                textAlign: "center",
                background: "transparent",
                color: "var(--ivory)",
                border: "1px solid var(--stone)",
                borderRadius: "2px",
                padding: "16px 24px",
                textDecoration: "none",
                transition: "border-color 200ms",
              }}
            >
              ブランドストーリーを読む
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
