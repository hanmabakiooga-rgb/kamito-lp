"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface SlideImage {
  src: string;
  alt: string;
  captionName: string;
  captionSub: string;
  captionNameColor?: string;
  placeholderBg: string;
}

interface LineData {
  id: string;
  slides: SlideImage[];
  copy: string;
  price: string;
  priceColor?: string;
  minOrder: string;
}

const lines: LineData[] = [
  {
    id: "haku",
    slides: [
      {
        src: "/images/haku-01.jpg",
        alt: "haku パターン1",
        captionName: "haku",
        captionSub: "活版印刷 / プレインホワイト",
        placeholderBg: "#f5f0e8",
      },
      {
        src: "/images/haku-02.jpg",
        alt: "haku パターン2",
        captionName: "haku",
        captionSub: "空押し / グレージュ",
        placeholderBg: "#e8e4dc",
      },
      {
        src: "/images/haku-03.jpg",
        alt: "haku パターン3",
        captionName: "haku",
        captionSub: "活版 / ストライプエンボス",
        placeholderBg: "#d4cfc7",
      },
    ],
    copy: "やわらかい紙と形で、あなたらしさをそっと包む。",
    price: "¥38,000〜",
    minOrder: "100枚〜",
  },
  {
    id: "en",
    slides: [
      {
        src: "/images/en-01.jpg",
        alt: "en パターン1",
        captionName: "en",
        captionSub: "楕円ダイカット",
        placeholderBg: "#2d2926",
      },
      {
        src: "/images/en-02.jpg",
        alt: "en パターン2",
        captionName: "en",
        captionSub: "角丸正方形",
        placeholderBg: "#3a3530",
      },
      {
        src: "/images/en-03.jpg",
        alt: "en パターン3",
        captionName: "en",
        captionSub: "アーチ型",
        placeholderBg: "#262320",
      },
    ],
    copy: "深く刻まれた凹凸が、渡した瞬間に語りかける。",
    price: "¥50,000〜",
    minOrder: "100枚〜",
  },
  {
    id: "kiza",
    slides: [
      {
        src: "/images/kiza-01.jpg",
        alt: "kiza パターン1",
        captionName: "kiza",
        captionSub: "ゴールド箔押し",
        captionNameColor: "var(--gold)",
        placeholderBg: "#1a1714",
      },
      {
        src: "/images/kiza-02.jpg",
        alt: "kiza パターン2",
        captionName: "kiza",
        captionSub: "シルバー箔押し",
        captionNameColor: "#a8a8a8",
        placeholderBg: "#0f0e0c",
      },
      {
        src: "/images/kiza-03.jpg",
        alt: "kiza パターン3",
        captionName: "kiza",
        captionSub: "ピンクゴールド箔",
        captionNameColor: "#d4a06e",
        placeholderBg: "#1e1614",
      },
    ],
    copy: "光を吸い込む箔が、静かにブランドの格を証明する。",
    price: "¥44,000〜",
    priceColor: "var(--gold)",
    minOrder: "要見積もり対応",
  },
];

function InnerCarousel({ slides }: { slides: SlideImage[] }) {
  const [current, setCurrent] = useState(0);
  const startXRef = useRef(0);
  const isDraggingRef = useRef(false);

  const goTo = useCallback(
    (idx: number) => setCurrent(((idx % slides.length) + slides.length) % slides.length),
    [slides.length]
  );

  return (
    <div>
      <div style={{ width: "100%", overflow: "hidden", position: "relative" }}>
        <div
          style={{
            display: "flex",
            transition: "transform 400ms cubic-bezier(0.4,0,0.2,1)",
            willChange: "transform",
            transform: `translateX(-${current * 100}%)`,
          }}
          onTouchStart={(e) => {
            startXRef.current = e.touches[0].clientX;
            isDraggingRef.current = true;
          }}
          onTouchEnd={(e) => {
            if (!isDraggingRef.current) return;
            const dx = e.changedTouches[0].clientX - startXRef.current;
            if (Math.abs(dx) > 30) goTo(dx < 0 ? current + 1 : current - 1);
            isDraggingRef.current = false;
          }}
          onMouseDown={(e) => {
            startXRef.current = e.clientX;
            isDraggingRef.current = true;
            e.preventDefault();
          }}
          onMouseUp={(e) => {
            if (!isDraggingRef.current) return;
            const dx = e.clientX - startXRef.current;
            if (Math.abs(dx) > 30) goTo(dx < 0 ? current + 1 : current - 1);
            isDraggingRef.current = false;
          }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              style={{
                minWidth: "100%",
                aspectRatio: "1.75",
                position: "relative",
                flexShrink: 0,
                overflow: "hidden",
                backgroundColor: slide.placeholderBg,
              }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "10px 14px",
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-latin), 'Cormorant Garamond', serif",
                    fontSize: "16px",
                    fontWeight: 300,
                    letterSpacing: "0.2em",
                    color: slide.captionNameColor || "#fafafa",
                  }}
                >
                  {slide.captionName}
                </span>
                <span
                  style={{
                    fontFamily: "var(--font-latin), 'Cormorant Garamond', serif",
                    fontSize: "9px",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  {slide.captionSub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          paddingTop: "10px",
        }}
      >
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              goTo(i);
            }}
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              background: i === current ? "#8a8078" : "#3a3530",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "background 200ms",
            }}
            aria-label={`Image ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export function LinesCarousel() {
  const [current, setCurrent] = useState(0);
  const startXRef = useRef(0);
  const isDraggingRef = useRef(false);

  const goTo = useCallback(
    (idx: number) => setCurrent(((idx % lines.length) + lines.length) % lines.length),
    []
  );

  return (
    <section
      style={{ background: "var(--ink)", padding: "96px 0" }}
    >
      <div style={{ maxWidth: "440px", margin: "0 auto", padding: "0 28px" }}>
        <div
          data-reveal
          style={{
            fontFamily: "var(--font-latin), 'Cormorant Garamond', serif",
            fontSize: "11px",
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--copper)",
            marginBottom: "48px",
          }}
        >
          Product Lines
        </div>
      </div>

      <div data-reveal style={{ overflow: "hidden", width: "100%", marginTop: "32px" }}>
        <div
          style={{
            display: "flex",
            transition: "transform 500ms cubic-bezier(0.4,0,0.2,1)",
            willChange: "transform",
            transform: `translateX(-${current * 100}%)`,
          }}
          onTouchStart={(e) => {
            startXRef.current = e.touches[0].clientX;
            isDraggingRef.current = true;
          }}
          onTouchEnd={(e) => {
            if (!isDraggingRef.current) return;
            const dx = e.changedTouches[0].clientX - startXRef.current;
            if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
            isDraggingRef.current = false;
          }}
          onMouseDown={(e) => {
            startXRef.current = e.clientX;
            isDraggingRef.current = true;
          }}
          onMouseUp={(e) => {
            if (!isDraggingRef.current) return;
            const dx = e.clientX - startXRef.current;
            if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
            isDraggingRef.current = false;
          }}
        >
          {lines.map((line) => (
            <div
              key={line.id}
              style={{
                minWidth: "100%",
                padding: "0 28px",
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              <InnerCarousel slides={line.slides} />
              <div style={{ paddingBottom: "8px" }}>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 300,
                    lineHeight: 1.9,
                    letterSpacing: "0.06em",
                    color: "var(--warm-mid)",
                  }}
                >
                  {line.copy}
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginTop: "12px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-latin), 'Cormorant Garamond', serif",
                      fontSize: "16px",
                      fontWeight: 300,
                      letterSpacing: "0.1em",
                      color: line.priceColor || "var(--copper)",
                    }}
                  >
                    {line.price}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--font-latin), 'Cormorant Garamond', serif",
                      fontSize: "10px",
                      letterSpacing: "0.15em",
                      color: "var(--stone)",
                    }}
                  >
                    {line.minOrder}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginTop: "28px",
        }}
      >
        {lines.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: i === current ? "var(--warm-mid)" : "#4a4540",
              border: "none",
              cursor: "pointer",
              padding: 0,
              transition: "background 300ms",
            }}
            aria-label={`Line ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
