"use client";

import { useEffect, useRef, useState } from "react";
import TrueFocus from "@/components/TrueFocus";

/* ─────────────────────────────────────────────
   Inline ReactBits-style components
   (copy these to /components if you want them standalone)
───────────────────────────────────────────── */

/** ScrollReveal — fades + slides children in when they enter the viewport */
function ScrollReveal({
  children,
  delay = 0,
  direction = "up"
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const translate =
    direction === "left"
      ? "translateX(-32px)"
      : direction === "right"
        ? "translateX(32px)"
        : "translateY(28px)";

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "none" : translate,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

/** GlowCard — card with animated gradient border glow on hover */
function GlowCard({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty("--mx", `${x}%`);
    card.style.setProperty("--my", `${y}%`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`glow-card ${className}`}
      style={{ "--mx": "50%", "--my": "50%" } as React.CSSProperties}
    >
      <div className="glow-card-inner">{children}</div>
    </div>
  );
}

/** CountUp — animates a number from 0 to target */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start = 0;
        const duration = 1400;
        const step = (timestamp: number, startTime: number) => {
          const progress = Math.min((timestamp - startTime) / duration, 1);
          setVal(Math.floor(progress * to));
          if (progress < 1) requestAnimationFrame((ts) => step(ts, startTime));
          else setVal(to);
        };
        requestAnimationFrame((ts) => step(ts, ts));
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Data
───────────────────────────────────────────── */
const HIGHLIGHTS = [
  {
    emoji: "🦌",
    label: "Chocolate Hills",
    sub: "1,268 perfectly cone-shaped hills"
  },
  {
    emoji: "🐠",
    label: "Tarsier Sanctuary",
    sub: "Home of the world's smallest primate"
  },
  {
    emoji: "⛵",
    label: "Loboc River Cruise",
    sub: "Float through lush river rainforest"
  },
  {
    emoji: "🌊",
    label: "Panglao Island",
    sub: "Crystal-clear waters & white sand"
  },
  {
    emoji: "🏛️",
    label: "Baclayon Church",
    sub: "Built 1596 — one of the oldest in PH"
  },
  {
    emoji: "🦈",
    label: "Whale Shark Watching",
    sub: "Oslob & Balicasag diving sites"
  }
];

const STATS = [
  { value: 1268, suffix: "", label: "Chocolate Hills" },
  { value: 47, suffix: "+", label: "Dive Sites" },
  { value: 1596, suffix: "", label: "Year Founded" },
  { value: 4, suffix: "h", label: "From Manila" }
];

const GALLERY = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Chocolate_Hills_overview.JPG/1280px-Chocolate_Hills_overview.JPG",
    alt: "Chocolate Hills"
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Tarsier_Hubble.jpg/800px-Tarsier_Hubble.jpg",
    alt: "Philippine Tarsier"
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Panglao_Island%2C_Bohol.jpg/1280px-Panglao_Island%2C_Bohol.jpg",
    alt: "Panglao Beach"
  }
];

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */
export default function BoholDetails() {
  return (
    <>
      {/* ── Google Font ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,400&family=Outfit:wght@300;400;500;600&display=swap');

        :root {
          --sand: white;
          --ocean: #1a6b6e;
          --ocean-light: #11b09b72;
          --clay: #c46b2d;
          --ink: #1a1209;
          --muted: #7a6a58;
        }

        body {}

        .bohol-root { color: var(--ink);  background: radial-gradient(ellipse 80% 60% at 50% 0%, #2a9d8f22 0%, transparent 70%),
                      radial-gradient(ellipse 60% 40% at 80% 100%, #c46b2d18 0%, transparent 60%); overflow-x: hidden; }

        /* ── Hero ── */
        .hero {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          text-align: center;
        }



        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(26,107,110,0.1);
          border: 1px solid rgba(26,107,110,0.2);
          color: var(--ocean);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 6px 14px;
          border-radius: 9999px;
          margin-bottom: 28px;
        }

        .hero-title {
         
          font-size: clamp(52px, 10vw, 120px);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -2px;
          color: var(--ink);
          margin: 0 0 8px;
        }

        .hero-title em {
          font-style: italic;
          color: var(--ocean);
        }

        .hero-subtitle {
          font-style: italic;
          font-size: clamp(16px, 3vw, 22px);
          color: var(--muted);
          margin: 16px 0 48px;
          font-weight: 400;
        }

        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--ocean);
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: 9999px;
          border: none;
          cursor: pointer;
          letter-spacing: 0.02em;
          transition: background 0.2s, transform 0.2s;
          text-decoration: none;
        }
        .hero-cta:hover { background: var(--ocean-light); transform: scale(0.97); }

        .hero-scroll-hint {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
          opacity: 0.6;
          animation: bounce 2s infinite;
        }
        @keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(6px); } }

        /* ── Stats ── */
        .stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: rgba(26,107,110,0.12);
          border-top: 1px solid rgba(26,107,110,0.12);
          border-bottom: 1px solid rgba(26,107,110,0.12);
          padding: 0;
        }
        @media (max-width: 600px) { .stats-row { grid-template-columns: repeat(2, 1fr); } }

        .stat-cell {
          background: var(--sand);
          padding: 32px 20px;
          text-align: center;
        }
        .stat-num {
          font-size: clamp(36px, 6vw, 56px);
          font-weight: 700;
          color: var(--ocean);
          line-height: 1;
          display: block;
          margin-bottom: 6px;
        }
        .stat-label {
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted);
          font-weight: 500;
        }

        /* ── Section wrapper ── */
        .section { max-width: 1100px; margin: 0 auto; padding: 80px 24px; }
        .section-label {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--clay);
          font-weight: 600;
          margin-bottom: 12px;
        }
        .section-title {
          font-size: clamp(30px, 5vw, 48px);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -1px;
          margin: 0 0 40px;
          max-width: 540px;
        }

        /* ── Highlights grid ── */
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }

        .glow-card {
          position: relative;
          border-radius: 20px;
          cursor: default;
        }
        .glow-card::before {
          content: '';
          position: absolute;
          inset: -1px;
          border-radius: 21px;
          background: radial-gradient(circle at var(--mx) var(--my), rgba(42,157,143,0.35) 0%, transparent 60%);
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: 0;
        }
        .glow-card:hover::before { opacity: 1; }
        .glow-card-inner {
          position: relative;
          z-index: 1;
          background: #fff;
          border: 1px solid rgba(26,107,110,0.12);
          border-radius: 20px;
          padding: 28px;
          transition: box-shadow 0.25s ease, transform 0.25s ease;
        }
        .glow-card:hover .glow-card-inner {
          box-shadow: 0 12px 40px rgba(26,107,110,0.12);
          transform: translateY(-3px);
        }

        .card-emoji { font-size: 32px; margin-bottom: 14px; display: block; }
      
        .card-sub   { font-size: 13px; color: var(--muted); line-height: 1.5; margin: 0; }

        /* ── Gallery ── */
        .gallery-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          grid-template-rows: auto auto;
          gap: 12px;
        }
        @media (max-width: 640px) { .gallery-grid { grid-template-columns: 1fr; } }

        .gallery-img {
          width: 100%;
          aspect-ratio: 4/3;
          object-fit: cover;
          border-radius: 16px;
          display: block;
          transition: transform 0.4s ease, filter 0.4s ease;
          filter: saturate(0.9);
        }
        .gallery-img:hover { transform: scale(1.02); filter: saturate(1.1); }
        .gallery-img.tall { aspect-ratio: 3/4; grid-row: span 2; }
        @media (max-width: 640px) { .gallery-img.tall { aspect-ratio: 4/3; grid-row: span 1; } }

        /* ── Quote strip ── */
        .quote-strip {
          background: var(--ocean-light);
          padding: 64px 24px;
          text-align: center;
          overflow: hidden;
          position: relative;
        }
        .quote-strip::before {
          content: '"';
          position: absolute;
          top: -40px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 240px;
          color: rgba(255,255,255,0.04);
          line-height: 1;
          pointer-events: none;
        }
        .quote-text {
          font-style: italic;
          font-size: clamp(20px, 4vw, 34px);
          color: black;
          max-width: 700px;
          margin: 0 auto 16px;
          line-height: 1.4;
        }
        .quote-attr {
          font-size: 13px;
          color: rgba(55, 55, 55, 0.71);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        /* ── Footer strip ── */
        .footer-strip {
          border-top: 1px solid rgba(26,107,110,0.12);
          padding: 32px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1100px;
          margin: 0 auto;
          font-size: 13px;
          color: var(--muted);
          flex-wrap: wrap;
          gap: 12px;
        }
        .footer-dot {
          width: 8px; height: 8px;
          background: var(--ocean-light);
          border-radius: 50%;
          display: inline-block;
          margin-right: 8px;
          animation: pulse 2s infinite;
        }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
      `}</style>

      <main className="bohol-root">
        <div className="p-10">
          <TrueFocus
            sentence="Beyond Bohol"
            manualMode={false}
            blurAmount={5}
            borderColor="#5227FF"
            animationDuration={0.5}
            pauseBetweenAnimations={1}
          />
        </div>
        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-bg" />

          <ScrollReveal>
            <div className="hero-badge">🇵🇭 &nbsp; Province of Bohol</div>
          </ScrollReveal>

          <ScrollReveal delay={80}>
            <h1 className="hero-title">
              The <em>Pearl</em>
              <br />
              of the Visayas
            </h1>
          </ScrollReveal>

          <ScrollReveal delay={180}>
            <p className="hero-subtitle">
              Where ancient hills, emerald seas & living wonders meet
            </p>
          </ScrollReveal>

          <ScrollReveal delay={260}>
            {/* TrueFocus from ReactBits highlights key words */}
            <TrueFocus
              sentence="Nature · Culture · Adventure · Serenity"
              manualMode={false}
              blurAmount={4}
              borderColor="#2a9d8f"
              animationDuration={0.5}
              pauseBetweenAnimations={1}
            />
          </ScrollReveal>

          <ScrollReveal delay={340}>
            <a
              className="hero-cta"
              href="#highlights"
              style={{ marginTop: 40 }}
            >
              Explore Bohol ↓
            </a>
          </ScrollReveal>

          <div className="hero-scroll-hint">
            <span>Scroll</span>
            <svg width="14" height="20" viewBox="0 0 14 20" fill="none">
              <rect
                x="1"
                y="1"
                width="12"
                height="18"
                rx="6"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx="7" cy="6" r="2" fill="currentColor" />
            </svg>
          </div>
        </section>

        {/* ── STATS ── */}
        <div className="stats-row">
          {STATS.map((s) => (
            <div className="stat-cell" key={s.label}>
              <span className="stat-num">
                <CountUp to={s.value} suffix={s.suffix} />
              </span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        {/* ── HIGHLIGHTS ── */}
        <section className="section" id="highlights">
          <ScrollReveal>
            <p className="section-label">Top Attractions</p>
            <h2 className="section-title">
              Six reasons Bohol stays with you forever
            </h2>
          </ScrollReveal>

          <div className="highlights-grid">
            {HIGHLIGHTS.map((h, i) => (
              <ScrollReveal key={h.label} delay={i * 60}>
                <GlowCard>
                  <span className="card-emoji">{h.emoji}</span>
                  <p className="card-title">{h.label}</p>
                  <p className="card-sub">{h.sub}</p>
                </GlowCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ── QUOTE ── */}
        <div className="quote-strip">
          <ScrollReveal>
            <p className="quote-text">
              Bohol is not just a destination — it is a feeling that lingers
              long after the tide pulls you home.
            </p>
            <p className="quote-attr">— Bohol Tourism Board</p>
          </ScrollReveal>
        </div>

        {/* ── GALLERY ── */}
        <section className="section">
          <ScrollReveal>
            <p className="section-label">Gallery</p>
            <h2 className="section-title">See it to believe it</h2>
          </ScrollReveal>

          <div className="gallery-grid">
            <ScrollReveal direction="left">
              <img
                className="gallery-img tall"
                src={GALLERY[0].src}
                alt={GALLERY[0].alt}
                loading="lazy"
              />
            </ScrollReveal>
            <ScrollReveal delay={120} direction="right">
              <img
                className="gallery-img"
                src={GALLERY[1].src}
                alt={GALLERY[1].alt}
                loading="lazy"
              />
            </ScrollReveal>
            <ScrollReveal delay={200} direction="right">
              <img
                className="gallery-img"
                src={GALLERY[2].src}
                alt={GALLERY[2].alt}
                loading="lazy"
              />
            </ScrollReveal>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="footer-strip">
          <span>
            <span className="footer-dot" />
            Bohol, Central Visayas, Philippines
          </span>
          <span>9.85°N 124.14°E · UTC+8</span>
        </footer>
      </main>
    </>
  );
}
