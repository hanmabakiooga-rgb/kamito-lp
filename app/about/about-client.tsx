"use client";

import { useReveal } from "../components/use-reveal";
import { Navigation } from "../components/navigation";
import { Footer } from "../components/footer";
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

function Divider({ color }: { color?: string }) {
  return (
    <div
      data-reveal
      style={{
        width: "32px",
        height: "1px",
        background: color || "var(--parchment)",
        margin: "56px 0",
      }}
    />
  );
}

export function AboutClient() {
  useReveal();

  return (
    <>
      <Navigation />

      {/* 1. Hero */}
      <section
        style={{
          paddingTop: "clamp(120px, 20vw, 200px)",
          paddingBottom: "clamp(80px, 14vw, 140px)",
          paddingLeft: "28px",
          paddingRight: "28px",
          background: "#ffffff",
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
              color: "var(--copper)",
              marginBottom: "40px",
            }}
          >
            Brand Story
          </div>
          <h1
            data-reveal
            data-delay="100"
            style={{
              fontSize: "clamp(28px, 7vw, 44px)",
              fontWeight: 300,
              letterSpacing: "0.16em",
              lineHeight: 1.6,
              color: "var(--ink)",
            }}
          >
            触れた瞬間に、
            <br />
            記憶に溶けこむ。
          </h1>
        </div>
      </section>

      {/* 2. ブランドの起源 */}
      <section style={{ padding: "clamp(64px, 12vw, 120px) 28px" }}>
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>Origin</Eyebrow>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 300,
              lineHeight: 2.2,
              letterSpacing: "0.07em",
              color: "var(--stone)",
            }}
          >
            <p data-reveal style={{ marginBottom: "1.8em" }}>
              名刺を渡すとき、相手の指先がほんの少し止まる——
              <br />
              その瞬間に、私たちは可能性を見た。
            </p>
            <p data-reveal data-delay="80" style={{ marginBottom: "1.8em" }}>
              デジタルの波が加速するほど、
              <strong style={{ color: "var(--ink)", fontWeight: 400 }}>
                物に触れる体験
              </strong>
              の希少性は高まっていく。
              スクリーン越しには再現できない紙の凹凸、インクの匂い、
              手に残るかすかな重み。それらはすべて、言葉よりも先に記憶へ届く。
            </p>
            <p data-reveal data-delay="160" style={{ marginBottom: "1.8em" }}>
              <strong style={{ color: "var(--ink)", fontWeight: 400 }}>
                KAMITO（紙と、）
              </strong>
              は、その「触れる一瞬」を設計するブランドとして生まれた。
              活版印刷、ダイカット、箔押し——
              日本の印刷技術の粋を、一枚の名刺に閉じ込める。
            </p>
            <p data-reveal data-delay="240">
              「紙と、」の後に続く言葉は、受け取る人それぞれが決める。
              紙と、出会い。紙と、信頼。紙と、記憶。
              <br />
              その余白こそが、KAMITOの核にある思想だ。
            </p>
          </div>
        </div>
      </section>

      {/* 3. 大切にしていること */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 28px",
          background: "var(--ivory)",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>Values</Eyebrow>
          <SectionTitle color="var(--charcoal)">
            大切にしていること
          </SectionTitle>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0",
              marginTop: "40px",
            }}
          >
            {[
              {
                num: "01",
                title: "触感",
                subtitle: "Touch",
                body: "指が紙に触れた瞬間の情報量は、視覚のそれを凌駕する。活版の凹凸、ダイカットのエッジ、箔の滑らかさ。私たちは「触れてわかる違い」だけを追求する。",
              },
              {
                num: "02",
                title: "記憶",
                subtitle: "Memory",
                body: "もらった名刺をすぐ忘れる人は多い。けれど、指先に残った感触は不思議と消えない。一枚の紙が、何年も後の記憶に残り続ける——その力を信じている。",
              },
              {
                num: "03",
                title: "余白",
                subtitle: "Space",
                body: "語りすぎない。飾りすぎない。余白があるからこそ、受け手の想像が動き出す。KAMITOの名刺が静かに見えるのは、意図して引き算をしているからだ。",
              },
            ].map((item, i) => (
              <div key={item.num}>
                {i > 0 && (
                  <div
                    style={{
                      width: "100%",
                      height: "1px",
                      background: "var(--parchment)",
                    }}
                  />
                )}
                <div
                  data-reveal
                  data-delay={String(i * 80)}
                  style={{ padding: "40px 0" }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      gap: "16px",
                      marginBottom: "16px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: latin,
                        fontSize: "28px",
                        fontWeight: 300,
                        letterSpacing: "0.05em",
                        color: "var(--parchment)",
                        lineHeight: 1,
                      }}
                    >
                      {item.num}
                    </span>
                    <div>
                      <span
                        style={{
                          fontSize: "18px",
                          fontWeight: 400,
                          letterSpacing: "0.15em",
                          color: "var(--charcoal)",
                        }}
                      >
                        {item.title}
                      </span>
                      <span
                        style={{
                          fontFamily: latin,
                          fontSize: "11px",
                          fontWeight: 400,
                          letterSpacing: "0.2em",
                          color: "var(--warm-mid)",
                          marginLeft: "12px",
                          textTransform: "uppercase",
                        }}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 300,
                      lineHeight: 2.0,
                      letterSpacing: "0.06em",
                      color: "var(--stone)",
                      paddingLeft: "44px",
                    }}
                  >
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. 3ライン紹介 */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 28px",
          background: "var(--ink)",
          color: "var(--ivory)",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>Product Lines</Eyebrow>
          <SectionTitle>三つのライン</SectionTitle>
          <p
            data-reveal
            style={{
              fontSize: "14px",
              fontWeight: 300,
              lineHeight: 2.0,
              letterSpacing: "0.07em",
              color: "var(--warm-mid)",
              marginBottom: "48px",
            }}
          >
            それぞれの加工が、それぞれの「伝え方」を持つ。
            <br />
            あなたのブランドにふさわしい一枚を。
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "0",
            }}
          >
            {[
              {
                name: "haku",
                process: "活版印刷・空押し",
                price: "¥38,000〜",
                desc: "やわらかい紙肌に、活字が静かに沈む。凹凸で語る、控えめな強さ。",
                priceColor: "var(--copper)",
              },
              {
                name: "en",
                process: "ダイカット・デジタル印刷",
                price: "¥50,000〜",
                desc: "形そのものが名前を語る。楕円、角丸、アーチ——型破りな輪郭が記憶に残る。",
                priceColor: "var(--copper)",
              },
              {
                name: "kiza",
                process: "箔押し・濃色ボード",
                price: "¥44,000〜",
                desc: "光を吸い、光を放つ。箔の静かな輝きが、ブランドの格を証明する。フルカスタム対応。",
                priceColor: "var(--gold)",
              },
            ].map((line, i) => (
              <div key={line.name}>
                {i > 0 && (
                  <div
                    style={{
                      width: "100%",
                      height: "1px",
                      background: "var(--charcoal)",
                    }}
                  />
                )}
                <div
                  data-reveal
                  data-delay={String(i * 100)}
                  style={{ padding: "36px 0" }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: latin,
                        fontSize: "24px",
                        fontWeight: 300,
                        letterSpacing: "0.2em",
                        color: "var(--ivory)",
                      }}
                    >
                      {line.name}
                    </span>
                    <span
                      style={{
                        fontFamily: latin,
                        fontSize: "14px",
                        fontWeight: 300,
                        letterSpacing: "0.1em",
                        color: line.priceColor,
                      }}
                    >
                      {line.price}
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: latin,
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--stone)",
                      marginBottom: "12px",
                    }}
                  >
                    {line.process}
                  </div>
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 300,
                      lineHeight: 1.9,
                      letterSpacing: "0.06em",
                      color: "var(--warm-mid)",
                    }}
                  >
                    {line.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div data-reveal style={{ marginTop: "16px" }}>
            <p
              style={{
                fontSize: "12px",
                fontWeight: 300,
                letterSpacing: "0.06em",
                lineHeight: 1.9,
                color: "var(--stone)",
              }}
            >
              全ライン100枚〜小ロット対応。価格はすべて税抜き表示です。
            </p>
          </div>
        </div>
      </section>

      {/* 5. クラフトマンシップ */}
      <section
        style={{
          padding: "clamp(64px, 12vw, 120px) 28px",
          background: "#ffffff",
        }}
      >
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <Eyebrow>Craftsmanship</Eyebrow>
          <SectionTitle color="var(--charcoal)">
            つくる人と、届ける人
          </SectionTitle>

          <div
            style={{
              fontSize: "15px",
              fontWeight: 300,
              lineHeight: 2.2,
              letterSpacing: "0.07em",
              color: "var(--stone)",
            }}
          >
            <p data-reveal style={{ marginBottom: "1.8em" }}>
              KAMITOの名刺は、大阪・堺に工場を構える
              <strong style={{ color: "var(--ink)", fontWeight: 400 }}>
                羽車（はぐるま）
              </strong>
              との協業で生まれている。
            </p>
            <p data-reveal data-delay="80" style={{ marginBottom: "1.8em" }}>
              羽車は、封筒・紙製品の製造において
              一世紀を超える歴史を持つ老舗。
              活版印刷機の微細な圧力調整、箔押しの温度管理、
              ダイカットの刃型設計——すべてが、職人の手と経験に支えられている。
            </p>
            <p data-reveal data-delay="160">
              私たちは「設計」を、羽車は「実現」を担う。
              <br />
              デジタルで完結しない、手仕事の信頼関係がここにある。
            </p>
          </div>

          <Divider />

          <p
            data-reveal
            style={{
              fontFamily: latin,
              fontSize: "13px",
              fontStyle: "italic",
              letterSpacing: "0.12em",
              lineHeight: 1.8,
              color: "var(--warm-mid)",
            }}
          >
            A century of craft, distilled into one card.
          </p>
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
            まず、手に取ってみてください。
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
            画面で見るだけでは、KAMITOの本質は伝わりません。
            <br />
            サンプルセットで、紙の質感を確かめてください。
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
              href="/"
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
              トップページに戻る
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
