"use client";

import { useState } from "react";
import Link from "next/link";

const latin = "var(--font-latin), 'Cormorant Garamond', serif";

const paperOptions = [
  "Colors プレインホワイト 260g",
  "Colors グレージュ 870g",
  "Colors チャコールグレイ 870g",
  "Colors マットブラック 870g",
  "Colors ブルーブラック 290g",
  "Fabric シルバーグレイ 0.5mm",
  "Fabric ミルキーホワイト 0.5mm",
  "Fabric コーラルレッド 0.5mm",
  "Fabric ランプブラック 0.5mm",
  "Style ウッド ソフトクリーム 260g",
  "Style レイド プレインホワイト 260g",
  "二層合紙 スノーホワイト×チャコールグレイ",
  "相談して決める",
];

const foilOptions = [
  "ゴールド",
  "ツヤ有ゴールド",
  "ピンクゴールド",
  "シルバー",
  "カッパー",
  "プリズム",
  "パール系",
  "相談して決める",
];

const shapeOptions = [
  "標準（91×55mm）",
  "楕円ダイカット PNC_01",
  "角丸正方形 PNC_07",
  "アーチ型 PNC_04",
  "相談して決める",
];

const dataSpecs = [
  { key: "対応形式", val: "AI（Illustrator）/ PDF / PDF/X-4" },
  { key: "カラーモード", val: "CMYK（RGBは自動変換・色変化あり）" },
  { key: "解像度", val: "350dpi以上（活版・箔押しは600〜1200dpi）" },
  { key: "塗り足し", val: "仕上がりサイズより各3mm外側まで" },
  { key: "仕上がりサイズ", val: "標準名刺：91 × 55mm" },
  { key: "最小文字サイズ", val: "6pt以上（活版・箔押しは7〜8pt推奨）" },
  { key: "最小線幅", val: "0.2pt以上" },
  { key: "文字処理", val: "すべてアウトライン化してください" },
];

const priceMap: Record<string, string> = {
  sample: "¥1,500",
  haku: "¥38,000〜",
  en: "¥50,000〜",
  kiza: "¥44,000〜",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "#fafafa",
  border: "1px solid var(--parchment)",
  borderRadius: "2px",
  padding: "12px 14px",
  fontFamily: "'Noto Serif JP', serif",
  fontSize: "14px",
  fontWeight: 300,
  letterSpacing: "0.05em",
  color: "var(--charcoal)",
  outline: "none",
  WebkitAppearance: "none",
  appearance: "none" as const,
};

const selectStyle: React.CSSProperties = {
  ...inputStyle,
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%238a8078' stroke-width='1.5' fill='none'/%3E%3C/svg%3E\")",
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 14px center",
  paddingRight: "36px",
  cursor: "pointer",
};

const btnPrimary: React.CSSProperties = {
  display: "block",
  width: "100%",
  fontFamily: "'Noto Serif JP', serif",
  fontSize: "13px",
  fontWeight: 300,
  letterSpacing: "0.15em",
  textAlign: "center",
  background: "var(--charcoal)",
  color: "#fafafa",
  border: "none",
  borderRadius: "2px",
  padding: "16px 24px",
  cursor: "pointer",
  transition: "background 200ms",
};

const btnSecondary: React.CSSProperties = {
  display: "block",
  width: "100%",
  marginTop: "12px",
  fontFamily: "'Noto Serif JP', serif",
  fontSize: "13px",
  fontWeight: 300,
  letterSpacing: "0.15em",
  textAlign: "center",
  background: "transparent",
  color: "var(--stone)",
  border: "1px solid var(--parchment)",
  borderRadius: "2px",
  padding: "14px 24px",
  cursor: "pointer",
  transition: "border-color 200ms",
};

interface LineCardInfo {
  id: string;
  name: string;
  process: string;
  price: string;
}

const lineCards: LineCardInfo[] = [
  { id: "haku", name: "haku", process: "活版印刷 · 空押し · 特殊紙", price: "¥38,000〜" },
  { id: "en", name: "en", process: "ダイカット · デジタル印刷", price: "¥50,000〜" },
  { id: "kiza", name: "kiza", process: "箔押し · 濃色ボード", price: "¥44,000〜" },
];

export function OrderClient() {
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<"sample" | "honchu" | null>(null);
  const [selectedLine, setSelectedLine] = useState<string | null>(null);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [qty, setQty] = useState("100");
  const [paper, setPaper] = useState("");
  const [foil, setFoil] = useState("");
  const [shape, setShape] = useState("標準（91×55mm）");
  const [designType, setDesignType] = useState<"self" | "consult">("self");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [email, setEmail] = useState("");
  const [tel, setTel] = useState("");
  const [zip, setZip] = useState("");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");

  function goStep(n: number) {
    setStep(n);
    window.scrollTo(0, 0);
  }

  function selectSample() {
    setOrderType("sample");
    setSelectedLine("sample");
    goStep(3);
  }

  function selectLine(line: string) {
    setSelectedLine(line);
    setOrderType("honchu");
  }

  if (submitted) {
    return (
      <>
        <OrderNav />
        <div style={{ maxWidth: "480px", margin: "0 auto", padding: "48px 28px 96px" }}>
          <div
            style={{
              padding: "40px 0",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                fontFamily: latin,
                fontSize: "11px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--copper)",
              }}
            >
              Order Received
            </div>
            <h2
              style={{
                fontSize: "24px",
                fontWeight: 300,
                letterSpacing: "0.1em",
                lineHeight: 1.5,
              }}
            >
              ありがとうございます。
            </h2>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 300,
                lineHeight: 2.0,
                letterSpacing: "0.07em",
                color: "var(--warm-mid)",
                maxWidth: "320px",
              }}
            >
              ご注文を受け付けました。
              <br />
              担当よりメールにてご連絡します。
              <br />
              しばらくお待ちください。
            </p>
            <Link
              href="/"
              style={{
                fontFamily: latin,
                fontSize: "12px",
                letterSpacing: "0.15em",
                color: "var(--stone)",
                textDecoration: "none",
                borderBottom: "1px solid var(--parchment)",
                paddingBottom: "2px",
              }}
            >
              LPに戻る
            </Link>
          </div>
        </div>
      </>
    );
  }

  const isSample = orderType === "sample";
  const honEnabled = selectedLine && orderType === "honchu";

  return (
    <>
      <OrderNav />
      <div style={{ maxWidth: "480px", margin: "0 auto", padding: "48px 28px 96px" }}>
        <div
          style={{
            fontFamily: latin,
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--copper)",
            marginBottom: "40px",
          }}
        >
          Order
        </div>
        <h1
          style={{
            fontSize: "24px",
            fontWeight: 300,
            letterSpacing: "0.14em",
            lineHeight: 1.4,
            marginBottom: "8px",
          }}
        >
          注文する
        </h1>

        {/* Step tabs */}
        <div
          style={{
            display: "flex",
            gap: 0,
            marginBottom: "40px",
            borderBottom: "1px solid var(--parchment)",
          }}
        >
          {["01 種類", "02 仕様", "03 情報", "04 確認"].map((label, i) => (
            <div
              key={label}
              style={{
                flex: 1,
                textAlign: "center",
                padding: "12px 4px",
                fontFamily: latin,
                fontSize: "11px",
                letterSpacing: "0.12em",
                color:
                  i + 1 === step
                    ? "var(--charcoal)"
                    : i + 1 < step
                      ? "var(--copper)"
                      : "var(--sand)",
                cursor: "pointer",
                borderBottom:
                  i + 1 === step
                    ? "2px solid var(--charcoal)"
                    : "2px solid transparent",
                marginBottom: "-1px",
                transition: "color 200ms, border-color 200ms",
              }}
              onClick={() => {
                if (i + 1 < step) goStep(i + 1);
              }}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Step 1: Order type */}
        {step === 1 && (
          <div>
            <div
              style={{
                background: "#fafafa",
                border: "1px solid var(--parchment)",
                borderRadius: "2px",
                padding: "20px",
                marginBottom: "28px",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-8px",
                  left: "16px",
                  padding: "0 8px",
                  fontFamily: latin,
                  fontSize: "9px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "var(--copper)",
                  background: "#ffffff",
                }}
              >
                おすすめ
              </div>
              <div
                style={{
                  fontFamily: latin,
                  fontSize: "32px",
                  fontWeight: 300,
                  letterSpacing: "0.1em",
                  color: "var(--charcoal)",
                  marginBottom: "4px",
                }}
              >
                ¥1,500
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 300,
                  letterSpacing: "0.07em",
                  color: "var(--copper)",
                  marginBottom: "12px",
                  lineHeight: 1.7,
                }}
              >
                30日以内の本発注でサンプル代全額還元
              </div>
              <ul style={{ listStyle: "none" }}>
                {[
                  "en × 1 / kiza × 2 / haku × 1（計4枚）",
                  "ブランドストーリーカード同封",
                  "価格表・発注方法カード同封",
                  "和紙で丁寧に梱包してお届け",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      fontSize: "12px",
                      fontWeight: 300,
                      letterSpacing: "0.06em",
                      color: "var(--stone)",
                      lineHeight: 2.0,
                      paddingLeft: "14px",
                      position: "relative",
                    }}
                  >
                    <span style={{ position: "absolute", left: 0 }}>—</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <button style={btnPrimary} onClick={selectSample}>
              サンプルセットを注文する
            </button>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                margin: "32px 0",
                fontFamily: latin,
                fontSize: "11px",
                letterSpacing: "0.15em",
                color: "var(--sand)",
              }}
            >
              <span style={{ flex: 1, height: "1px", background: "var(--parchment)" }} />
              または
              <span style={{ flex: 1, height: "1px", background: "var(--parchment)" }} />
            </div>

            <div style={{ marginBottom: "28px" }}>
              <div
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 300,
                  letterSpacing: "0.1em",
                  color: "var(--stone)",
                  marginBottom: "8px",
                }}
              >
                本発注
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {lineCards.map((lc) => (
                  <div
                    key={lc.id}
                    onClick={() => selectLine(lc.id)}
                    style={{
                      border: `1px solid ${selectedLine === lc.id && orderType === "honchu" ? "var(--charcoal)" : "var(--parchment)"}`,
                      borderRadius: "2px",
                      padding: "16px",
                      cursor: "pointer",
                      display: "flex",
                      gap: "14px",
                      alignItems: "center",
                      transition: "border-color 200ms",
                    }}
                  >
                    <div
                      style={{
                        width: "16px",
                        height: "16px",
                        borderRadius: "50%",
                        border: `1px solid ${selectedLine === lc.id && orderType === "honchu" ? "var(--charcoal)" : "var(--sand)"}`,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {selectedLine === lc.id && orderType === "honchu" && (
                        <div
                          style={{
                            width: "8px",
                            height: "8px",
                            borderRadius: "50%",
                            background: "var(--charcoal)",
                          }}
                        />
                      )}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: latin,
                          fontSize: "18px",
                          fontWeight: 300,
                          letterSpacing: "0.2em",
                          color: "var(--charcoal)",
                          marginBottom: "2px",
                        }}
                      >
                        {lc.name}
                      </div>
                      <div
                        style={{
                          fontFamily: latin,
                          fontSize: "10px",
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          color: "var(--warm-mid)",
                        }}
                      >
                        {lc.process}
                      </div>
                    </div>
                    <div
                      style={{
                        fontFamily: latin,
                        fontSize: "14px",
                        letterSpacing: "0.08em",
                        color: "var(--copper)",
                      }}
                    >
                      {lc.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              style={{
                ...btnPrimary,
                opacity: honEnabled ? 1 : 0.4,
                pointerEvents: honEnabled ? "auto" : "none",
              }}
              onClick={() => goStep(2)}
            >
              本発注へ進む
            </button>
            <Link href="/#sample" style={{ ...btnSecondary, textDecoration: "none" }}>
              相談してから決める
            </Link>
          </div>
        )}

        {/* Step 2: Spec */}
        {step === 2 && (
          <div>
            <FormGroup label="数量" required>
              <select style={selectStyle} value={qty} onChange={(e) => setQty(e.target.value)}>
                <option value="100">100枚</option>
                <option value="200">200枚</option>
                <option value="300">300枚</option>
                <option value="500">500枚</option>
                <option value="other">その他（相談）</option>
              </select>
              <FormHint>100枚〜100枚単位で承ります</FormHint>
            </FormGroup>

            <FormGroup label="紙素材" required>
              <select style={selectStyle} value={paper} onChange={(e) => setPaper(e.target.value)}>
                <option value="">選択してください</option>
                {paperOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </FormGroup>

            {selectedLine === "kiza" && (
              <FormGroup label="箔の色（kizaのみ）">
                <select style={selectStyle} value={foil} onChange={(e) => setFoil(e.target.value)}>
                  <option value="">選択してください</option>
                  {foilOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </FormGroup>
            )}

            <FormGroup label="形状">
              <select style={selectStyle} value={shape} onChange={(e) => setShape(e.target.value)}>
                {shapeOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </FormGroup>

            <FormGroup label="デザインデータ">
              <div
                style={{
                  display: "flex",
                  gap: 0,
                  border: "1px solid var(--parchment)",
                  borderRadius: "2px",
                  overflow: "hidden",
                  marginBottom: "4px",
                }}
              >
                {(["self", "consult"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setDesignType(t)}
                    style={{
                      flex: 1,
                      padding: "12px 8px",
                      textAlign: "center",
                      fontFamily: "'Noto Serif JP', serif",
                      fontSize: "13px",
                      fontWeight: 300,
                      letterSpacing: "0.08em",
                      cursor: "pointer",
                      border: "none",
                      background: designType === t ? "var(--charcoal)" : "#fafafa",
                      color: designType === t ? "#fafafa" : "var(--stone)",
                      transition: "background 200ms, color 200ms",
                    }}
                  >
                    {t === "self" ? "自分で用意する" : "相談したい"}
                  </button>
                ))}
              </div>
              <FormHint>データ形式：PDF / AI（塗り足し3mm付き）</FormHint>
            </FormGroup>

            {/* Data specs */}
            <div
              style={{
                marginTop: "16px",
                border: "1px solid var(--parchment)",
                borderRadius: "2px",
              }}
            >
              <div
                onClick={() => setSpecsOpen(!specsOpen)}
                style={{
                  padding: "12px 14px",
                  fontSize: "12px",
                  fontWeight: 300,
                  letterSpacing: "0.08em",
                  color: "var(--stone)",
                  cursor: "pointer",
                  display: "flex",
                  justifyContent: "space-between",
                  transition: "background 200ms",
                }}
              >
                データ入稿の仕様を確認する
                <span>{specsOpen ? "↑" : "↓"}</span>
              </div>
              {specsOpen && (
                <div style={{ padding: "0 14px 14px" }}>
                  {dataSpecs.map((s) => (
                    <div
                      key={s.key}
                      style={{
                        display: "flex",
                        gap: "12px",
                        padding: "8px 0",
                        borderBottom: "1px solid #f5f5f5",
                        fontSize: "12px",
                        fontWeight: 300,
                        letterSpacing: "0.06em",
                      }}
                    >
                      <span style={{ color: "var(--warm-mid)", minWidth: "96px", flexShrink: 0 }}>
                        {s.key}
                      </span>
                      <span style={{ color: "var(--charcoal)" }}>{s.val}</span>
                    </div>
                  ))}
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 300,
                      letterSpacing: "0.06em",
                      lineHeight: 1.8,
                      color: "var(--warm-mid)",
                      marginTop: "10px",
                      padding: "10px",
                      background: "#fafafa",
                      borderRadius: "2px",
                    }}
                  >
                    Canvaをご使用の場合：PDFに書き出して入稿可。ただし色がRGBになるため発色が変わる場合があります。
                  </div>
                </div>
              )}
            </div>

            <div style={{ marginTop: "28px" }}>
              <button style={btnPrimary} onClick={() => goStep(3)}>
                次へ — お客様情報
              </button>
              <button style={btnSecondary} onClick={() => goStep(1)}>
                戻る
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Customer info */}
        {step === 3 && (
          <div>
            <FormGroup label="お名前" required>
              <input
                style={inputStyle}
                type="text"
                placeholder="山田 花子"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </FormGroup>
            <FormGroup label="屋号・ブランド名">
              <input
                style={inputStyle}
                type="text"
                placeholder="Nail Salon ○○"
                value={business}
                onChange={(e) => setBusiness(e.target.value)}
              />
            </FormGroup>
            <FormGroup label="メールアドレス" required>
              <input
                style={inputStyle}
                type="email"
                placeholder="hello@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormGroup>
            <FormGroup label="電話番号">
              <input
                style={inputStyle}
                type="tel"
                placeholder="090-0000-0000"
                value={tel}
                onChange={(e) => setTel(e.target.value)}
              />
            </FormGroup>
            <FormGroup label="お届け先住所" required>
              <input
                style={{ ...inputStyle, marginBottom: "8px" }}
                type="text"
                placeholder="郵便番号（ハイフンなし）"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
              />
              <input
                style={inputStyle}
                type="text"
                placeholder="都道府県・市区町村・番地"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </FormGroup>
            <FormGroup label="ご要望・備考">
              <textarea
                style={{ ...inputStyle, minHeight: "100px", resize: "vertical", lineHeight: 1.8 }}
                placeholder="デザインのイメージ、参考にしたいブランドなど、何でもお書きください。"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </FormGroup>
            <button style={btnPrimary} onClick={() => goStep(4)}>
              確認画面へ
            </button>
            <button style={btnSecondary} onClick={() => goStep(isSample ? 1 : 2)}>
              戻る
            </button>
          </div>
        )}

        {/* Step 4: Confirm */}
        {step === 4 && (
          <div>
            <ConfirmSection title="注文内容">
              <ConfirmRow label="種類" value={isSample ? "サンプルセット" : "本発注"} />
              <ConfirmRow
                label="ライン"
                value={isSample ? "en × 1 / kiza × 2 / haku × 1" : selectedLine || "—"}
              />
              <ConfirmRow label="数量" value={isSample ? "4枚" : `${qty}枚`} />
              <ConfirmRow label="紙素材" value={isSample ? "—" : paper || "—"} />
              <ConfirmRow label="形状" value={isSample ? "—" : shape || "—"} />
            </ConfirmSection>

            <ConfirmSection title="お客様情報">
              <ConfirmRow label="お名前" value={name || "—"} />
              <ConfirmRow label="ブランド名" value={business || "—"} />
              <ConfirmRow label="メール" value={email || "—"} />
              <ConfirmRow label="電話" value={tel || "—"} />
              <ConfirmRow
                label="住所"
                value={zip ? `${zip} ${address}` : address || "—"}
              />
            </ConfirmSection>

            <div
              style={{
                border: "1px solid var(--parchment)",
                borderRadius: "2px",
                padding: "20px",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  padding: "8px 0",
                }}
              >
                <span style={{ color: "var(--charcoal)", fontWeight: 400, fontSize: "13px" }}>
                  合計（税抜）
                </span>
                <span
                  style={{
                    color: "var(--copper)",
                    fontFamily: latin,
                    fontSize: "20px",
                  }}
                >
                  {priceMap[selectedLine || "sample"] || "¥1,500"}
                </span>
              </div>
            </div>

            <div
              style={{
                background: "#fafafa",
                borderLeft: "2px solid var(--parchment)",
                padding: "14px 16px",
                marginBottom: "24px",
                fontSize: "12px",
                fontWeight: 300,
                letterSpacing: "0.06em",
                lineHeight: 1.9,
                color: "var(--stone)",
              }}
            >
              ご注文確定後、担当よりメールにてご連絡します。
              <br />
              デザインデータの入稿方法もメールにてご案内します。
              <br />
              お支払いはStripeにて安全に処理されます。
            </div>

            <button style={btnPrimary} onClick={() => setSubmitted(true)}>
              注文を確定する
            </button>
            <button style={btnSecondary} onClick={() => goStep(3)}>
              戻る
            </button>
          </div>
        )}
      </div>
    </>
  );
}

function OrderNav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 28px",
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--parchment)",
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: latin,
          fontSize: "12px",
          letterSpacing: "0.15em",
          color: "var(--warm-mid)",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        ← LP に戻る
      </Link>
      <Link
        href="/"
        style={{
          fontSize: "16px",
          fontWeight: 300,
          letterSpacing: "0.25em",
          color: "var(--ink)",
          textDecoration: "none",
        }}
      >
        KAMITO
      </Link>
    </nav>
  );
}

function FormGroup({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "28px" }}>
      <label
        style={{
          display: "block",
          fontSize: "12px",
          fontWeight: 300,
          letterSpacing: "0.1em",
          color: "var(--stone)",
          marginBottom: "8px",
        }}
      >
        {label}
        {required && <span style={{ color: "var(--copper)", marginLeft: "4px" }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function FormHint({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontSize: "11px",
        fontWeight: 300,
        letterSpacing: "0.06em",
        color: "var(--warm-mid)",
        marginTop: "6px",
        lineHeight: 1.7,
      }}
    >
      {children}
    </div>
  );
}

function ConfirmSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "32px" }}>
      <div
        style={{
          fontFamily: latin,
          fontSize: "11px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--warm-mid)",
          marginBottom: "12px",
          paddingBottom: "8px",
          borderBottom: "1px solid var(--parchment)",
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
}

function ConfirmRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "16px",
        padding: "10px 0",
        borderBottom: "1px solid #f5f5f5",
        fontSize: "13px",
        fontWeight: 300,
        letterSpacing: "0.06em",
      }}
    >
      <span style={{ color: "var(--stone)", minWidth: "100px", flexShrink: 0 }}>{label}</span>
      <span style={{ color: "var(--charcoal)" }}>{value}</span>
    </div>
  );
}
