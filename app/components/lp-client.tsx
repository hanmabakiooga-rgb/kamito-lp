"use client";

import { useEffect } from "react";
import { useReveal } from "./use-reveal";
import { LinesCarousel } from "./lines-carousel";
import { Navigation } from "./navigation";
import { Footer } from "./footer";
import Link from "next/link";

const latin = "var(--font-latin), 'Cormorant Garamond', serif";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-reveal
      style={{
        fontFamily: latin,
        fontSize: "11px",
        fontWeight: 400,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color: "var(--copper)",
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

export function LPClient() {
  useReveal();

  useEffect(() => {
    setTimeout(() => {
      document.querySelectorAll(".hero-text [data-reveal]").forEach((el) => {
        const d = Number((el as HTMLElement).dataset.delay || 0);
        setTimeout(() => el.classList.add("visible"), d + 300);
      });
    }, 100);
  }, []);

  return (
    <>
      <Navigation />

      {/* 1. Hero */}
      <section
        style={{
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          paddingTop: "60px",
        }}
      >
        <div style={{ width: "100%", position: "relative", lineHeight: 0 }}>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            src="/hero.mp4"
            style={{ width: "100%", height: "auto", display: "block", opacity: 0.85 }}
          />
          <div
            style={{
              content: "''",
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: 0.055,
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
              backgroundSize: "256px",
            }}
          />
        </div>
        <div className="hero-text" style={{ padding: "40px 28px 64px" }}>
          <div
            data-reveal
            style={{
              fontFamily: latin,
              fontSize: "11px",
              fontWeight: 400,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "var(--copper)",
              marginBottom: "24px",
            }}
          >
            Special Cards
          </div>
          <h1
            data-reveal
            data-delay="100"
            style={{
              fontSize: "clamp(40px, 11vw, 64px)",
              fontWeight: 300,
              letterSpacing: "0.18em",
              lineHeight: 1.15,
              color: "var(--ink)",
              marginBottom: "20px",
            }}
          >
            KAMITO
            <br />
            <em style={{ fontStyle: "normal", color: "var(--copper)" }}>紙と、</em>
          </h1>
          <p
            data-reveal
            data-delay="200"
            style={{
              fontSize: "14px",
              fontWeight: 300,
              letterSpacing: "0.14em",
              lineHeight: 2.0,
              color: "var(--stone)",
              marginBottom: "40px",
              maxWidth: "320px",
            }}
          >
            触れた瞬間に、
            <br />
            記憶に溶けこむ。
          </p>
          <div
            data-reveal
            data-delay="350"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontFamily: latin,
              fontSize: "10px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--stone)",
            }}
          >
            <span
              style={{
                display: "block",
                width: "32px",
                height: "1px",
                background: "var(--stone)",
              }}
            />
            scroll
          </div>
        </div>
      </section>

      {/* 2. Brand Story */}
      <section style={{ padding: "96px 28px" }}>
        <div style={{ maxWidth: "440px", margin: "0 auto" }}>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 300,
              lineHeight: 2.2,
              letterSpacing: "0.07em",
              color: "var(--stone)",
            }}
          >
            <p data-reveal style={{ marginBottom: "1.6em" }}>
              すべてが、<strong style={{ color: "var(--ink)", fontWeight: 400 }}>画面の上で完結する</strong>時代になった。
            </p>
            <p data-reveal data-delay="80" style={{ marginBottom: "1.6em" }}>
              出会いも、やり取りも、記憶でさえも——スクロールされて、タップされて、いつの間にか流れていく。
            </p>
            <p data-reveal data-delay="160" style={{ marginBottom: "1.6em" }}>
              それでもまだ、<strong style={{ color: "var(--ink)", fontWeight: 400 }}>紙を選ぶ人がいる。</strong>
            </p>
            <p data-reveal data-delay="240">
              自分のブランドを、指先で伝えたい人が。デジタルでは絶対に再現できない「物の温度」を、誰かの記憶に刻もうとしている人が。
            </p>
          </div>
          <div
            data-reveal
            style={{
              width: "32px",
              height: "1px",
              background: "var(--parchment)",
              margin: "48px 0",
            }}
          />
          <p
            data-reveal
            style={{
              fontFamily: latin,
              fontSize: "13px",
              letterSpacing: "0.18em",
              color: "var(--stone)",
            }}
          >
            KAMITOは、その人たちのために作った。
          </p>
        </div>
      </section>

      {/* 3. Lines Carousel */}
      <LinesCarousel />

      {/* 4. Pricing */}
      <section style={{ padding: "96px 28px", background: "var(--cream)", color: "var(--charcoal)" }}>
        <div style={{ maxWidth: "440px", margin: "0 auto" }}>
          <Eyebrow>Pricing</Eyebrow>
          <SectionTitle color="var(--charcoal)">価格・仕様</SectionTitle>
          <table
            data-reveal
            style={{ width: "100%", borderCollapse: "collapse", marginTop: "32px" }}
          >
            <thead>
              <tr>
                {["ライン", "加工", "価格"].map((h) => (
                  <th
                    key={h}
                    style={{
                      textAlign: "left",
                      padding: "14px 0",
                      fontWeight: 400,
                      borderBottom: "var(--bd-light)",
                      fontFamily: latin,
                      fontSize: "11px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--stone)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: "haku", process: "活版印刷・空押し", price: "¥38,000〜" },
                { name: "en", process: "ダイカット・デジタル印刷", price: "¥50,000〜" },
                { name: "kiza", process: "箔押し・濃色ボード", price: "¥44,000〜" },
              ].map((row) => (
                <tr key={row.name}>
                  <td
                    style={{
                      textAlign: "left",
                      padding: "14px 0",
                      fontWeight: 300,
                      borderBottom: "var(--bd-light)",
                      fontSize: "13px",
                      letterSpacing: "0.06em",
                      fontFamily: latin,
                      color: "var(--charcoal)",
                    }}
                  >
                    <span style={{ fontSize: "16px", letterSpacing: "0.15em" }}>
                      {row.name}
                    </span>
                  </td>
                  <td
                    style={{
                      textAlign: "left",
                      padding: "14px 0",
                      fontWeight: 300,
                      borderBottom: "var(--bd-light)",
                      fontSize: "13px",
                      letterSpacing: "0.06em",
                      color: "var(--charcoal)",
                    }}
                  >
                    {row.process}
                  </td>
                  <td
                    style={{
                      textAlign: "left",
                      padding: "14px 0",
                      fontWeight: 300,
                      borderBottom: "var(--bd-light)",
                      color: "var(--copper-d)",
                      fontFamily: latin,
                      fontSize: "15px",
                    }}
                  >
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p
            data-reveal
            style={{
              fontSize: "12px",
              fontWeight: 300,
              letterSpacing: "0.06em",
              lineHeight: 1.9,
              color: "var(--stone)",
              marginTop: "20px",
            }}
          >
            全ライン100枚〜小ロット対応。
            <br />
            価格はすべて税抜き表示です。
            <br />
            kizaは仕様により変動・要見積もり。
          </p>
        </div>
      </section>

      {/* 5. Sample Set */}
      <section id="sample" style={{ padding: "96px 28px", background: "var(--ink)", color: "var(--ivory)" }}>
        <div style={{ maxWidth: "440px", margin: "0 auto" }}>
          <Eyebrow>Sample Set</Eyebrow>
          <SectionTitle>サンプルセット</SectionTitle>
          <p
            data-reveal
            style={{
              fontSize: "14px",
              fontWeight: 300,
              lineHeight: 2.0,
              letterSpacing: "0.07em",
              color: "var(--warm-mid)",
              marginBottom: "8px",
            }}
          >
            紙の質感は、画面では伝わらない。
          </p>

          <div
            data-reveal
            style={{
              border: "var(--bd-dark)",
              padding: "32px 24px",
              marginTop: "40px",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "-8px",
                left: "20px",
                padding: "0 10px",
                fontFamily: latin,
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--copper)",
                background: "var(--ink)",
              }}
            >
              sample set
            </div>
            <div
              style={{
                fontFamily: latin,
                fontSize: "36px",
                fontWeight: 300,
                letterSpacing: "0.1em",
                color: "var(--ivory)",
                marginBottom: "4px",
              }}
            >
              ¥1,500
            </div>
            <p
              style={{
                fontSize: "12px",
                fontWeight: 300,
                letterSpacing: "0.07em",
                lineHeight: 1.9,
                color: "var(--warm-mid)",
                marginBottom: "28px",
              }}
            >
              en×1 / kiza×2 / haku×1 — 計4枚
              <br />
              <span
                style={{
                  color: "var(--copper)",
                  fontFamily: latin,
                  letterSpacing: "0.1em",
                }}
              >
                30日以内の本発注でサンプル代全額還元
              </span>
            </p>
            <ul style={{ marginBottom: "28px", listStyle: "none" }}>
              {[
                "ブランドストーリーカード",
                "ラインカード（一言コピー）",
                "価格表・発注方法カード",
                "和紙で丁寧に包んでお届け",
              ].map((item) => (
                <li
                  key={item}
                  style={{
                    fontSize: "12px",
                    fontWeight: 300,
                    letterSpacing: "0.07em",
                    lineHeight: 2.0,
                    color: "var(--stone)",
                    paddingLeft: "16px",
                    position: "relative",
                  }}
                >
                  <span
                    style={{ position: "absolute", left: 0, color: "var(--stone)" }}
                  >
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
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
                cursor: "pointer",
                textDecoration: "none",
                transition: "background 200ms",
              }}
            >
              サンプルを注文する
            </Link>
          </div>
        </div>
      </section>

      {/* 5b. Order Flow */}
      <section style={{ padding: "96px 28px", background: "#fafafa" }}>
        <div style={{ maxWidth: "440px", margin: "0 auto" }}>
          <Eyebrow>How to Order</Eyebrow>
          <SectionTitle color="var(--charcoal)">発注の流れ</SectionTitle>

          <div data-reveal style={{ display: "flex", flexDirection: "column", marginTop: "8px" }}>
            {[
              {
                num: "01",
                title: "サンプルセットを注文する",
                desc: "まず¥1,500のサンプルセット（4枚）で紙の質感を確かめてください。30日以内の本発注でサンプル代は全額還元されます。",
              },
              {
                num: "02",
                title: "ラインと仕様を選ぶ",
                desc: "haku / en / kiza の3ラインから、紙素材・加工・形状をお選びください。ご要望に応じてご相談も承ります。",
                tags: ["haku — 活版印刷", "en — ダイカット", "kiza — 箔押し"],
              },
              {
                num: "03",
                title: "デザインデータを入稿",
                desc: "完成したデザインデータをお送りください。データチェック後、納期をご連絡します。データ作成が難しい場合はご相談ください。",
              },
              {
                num: "04",
                title: "製造・お届け",
                desc: "羽車（大阪・堺）にて丁寧に製造。完成後、直接お届けします。100枚〜小ロット対応です。",
              },
            ].map((step, i) => (
              <div key={step.num}>
                {i > 0 && (
                  <div
                    style={{
                      width: "1px",
                      height: "24px",
                      background: "#e4e4e4",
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
                      color: "#d4d4d4",
                      lineHeight: 1,
                      minWidth: "44px",
                      paddingTop: "2px",
                    }}
                  >
                    {step.num}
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
                    {step.tags && (
                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "6px",
                          marginTop: "10px",
                        }}
                      >
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              fontFamily: latin,
                              fontSize: "10px",
                              letterSpacing: "0.15em",
                              color: "var(--stone)",
                              border: "1px solid #e4e4e4",
                              padding: "3px 10px",
                              borderRadius: "2px",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div data-reveal style={{ marginTop: "48px" }}>
            <a
              href="#sample"
              style={{
                display: "block",
                width: "100%",
                fontFamily: "'Noto Serif JP', serif",
                fontSize: "13px",
                fontWeight: 300,
                letterSpacing: "0.15em",
                textAlign: "center",
                background: "transparent",
                color: "var(--charcoal)",
                border: "1px solid var(--sand)",
                borderRadius: "2px",
                padding: "16px 24px",
                cursor: "pointer",
                textDecoration: "none",
                transition: "border-color 200ms",
              }}
            >
              まずサンプルを試す — ¥1,500
            </a>
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section style={{ padding: "96px 28px", background: "var(--charcoal)" }}>
        <div style={{ maxWidth: "440px", margin: "0 auto" }}>
          <h2
            data-reveal
            style={{
              fontSize: "clamp(28px, 7vw, 40px)",
              fontWeight: 300,
              letterSpacing: "0.14em",
              lineHeight: 1.5,
              color: "var(--ivory)",
              marginBottom: "16px",
            }}
          >
            あなたのブランドを、
            <br />
            指先で語らせる。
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
            サンプルで確かめてから、本発注へ。
            <br />
            相談だけでも、気軽にどうぞ。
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
              href="/order"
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
              本発注を相談する
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
