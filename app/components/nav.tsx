"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap');

        .nav-root {
          font-family: 'DM Sans', sans-serif;
          position: sticky;
          top: 0;
          z-index: 50;
          width: 100%;
          padding: 12px 0;
          transition: padding 0.3s ease;
        }

        .nav-root.scrolled {
          padding: 8px 0;
        }

        .nav-inner {
          margin: 0 auto;
          max-width: 1120px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-pill {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(0, 0, 0, 0.08);
          backdrop-filter: blur(18px) saturate(180%);
          -webkit-backdrop-filter: blur(18px) saturate(180%);
          border-radius: 9999px;
          padding: 6px 8px 6px 6px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          box-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 0 0 0.5px rgba(0,0,0,0.04);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }

        .nav-root.scrolled .nav-pill {
          box-shadow: 0 4px 24px rgba(0,0,0,0.11), 0 0 0 0.5px rgba(0,0,0,0.06);
        }

        /* Logo */
        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 2px 10px 2px 4px;
          text-decoration: none;
        }

        .nav-logo-mark {
          width: 34px;
          height: 34px;
          background: #0a0a0a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.5px;
          flex-shrink: 0;
        }

        .nav-logo-name {
          font-size: 15px;
          font-weight: 600;
          color: #0a0a0a;
          letter-spacing: -0.3px;
        }

        /* Desktop links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2px;
        }

        @media (max-width: 767px) {
          .nav-links { display: none; }
        }

        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          padding: 7px 14px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 500;
          color: white;
          letter-spacing: -0.1px;
          transition: background 0.15s ease, color 0.15s ease;
          font-family: inherit;
        }

        .nav-link:hover {
          background: rgba(0, 0, 0, 0.06);
          color: #0a0a0a;
        }

        .nav-cta {
          background: #0a0a0a;
          border: none;
          cursor: pointer;
          padding: 8px 18px;
          border-radius: 9999px;
          font-size: 14px;
          font-weight: 600;
          color: #fff;
          letter-spacing: -0.2px;
          transition: opacity 0.15s ease, transform 0.15s ease;
          font-family: inherit;
          margin-left: 4px;
        }

        .nav-cta:hover {
          opacity: 0.82;
          transform: scale(0.98);
        }

        /* Hamburger */
        .nav-hamburger {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 50%;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4.5px;
          margin-right: 2px;
          transition: background 0.15s ease;
        }

        @media (max-width: 767px) {
          .nav-hamburger { display: flex; }
        }

        .nav-hamburger:hover {
          background: rgba(0,0,0,0.06);
        }

        .bar {
          display: block;
          width: 18px;
          height: 1.5px;
          background: #0a0a0a;
          border-radius: 2px;
          transition: transform 0.25s ease, opacity 0.25s ease;
          transform-origin: center;
        }

        .nav-hamburger.active .bar:nth-child(1) {
          transform: translateY(6px) rotate(45deg);
        }
        .nav-hamburger.active .bar:nth-child(2) {
          opacity: 0;
          transform: scaleX(0);
        }
        .nav-hamburger.active .bar:nth-child(3) {
          transform: translateY(-6px) rotate(-45deg);
        }

        /* Mobile drawer */
        .nav-mobile {
          position: absolute;
          top: calc(100% + 8px);
          left: 24px;
          right: 24px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 20px;
          padding: 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
          animation: slideDown 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .nav-mobile-link {
          background: none;
          border: none;
          cursor: pointer;
          padding: 11px 14px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 500;
          color: white;
          text-align: left;
          transition: background 0.15s ease, color 0.15s ease;
          font-family: inherit;
          letter-spacing: -0.1px;
        }

        .nav-mobile-link:hover {
          background: rgba(0,0,0,0.05);
          color: #0a0a0a;
        }

        .nav-mobile-cta {
          background: #0a0a0a;
          border: none;
          cursor: pointer;
          padding: 12px 14px;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          color: #fff;
          text-align: left;
          font-family: inherit;
          letter-spacing: -0.2px;
          margin-top: 2px;
          transition: opacity 0.15s ease;
        }

        .nav-mobile-cta:hover {
          opacity: 0.85;
        }
      `}</style>

      <nav
        className={`nav-root${scrolled ? " scrolled" : ""}`}
        style={{ position: "sticky" }}
      >
        <div className="nav-inner">
          <div className="nav-pill">
            {/* Logo */}
            <a className="nav-logo" href="#">
              <div className="nav-logo-mark">L</div>
              <span className="nav-logo-name">Logo</span>
            </a>

            {/* Desktop nav */}
            <div className="nav-links">
              <button className="nav-link">Home</button>
              <button className="nav-link">About</button>
              <button className="nav-cta">Contact</button>
            </div>

            {/* Hamburger */}
            <button
              className={`nav-hamburger${open ? " active" : ""}`}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              <span className="bar" />
              <span className="bar" />
              <span className="bar" />
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {open && (
          <div className="nav-mobile">
            <button className="nav-mobile-link" onClick={() => setOpen(false)}>
              Home
            </button>
            <button className="nav-mobile-link" onClick={() => setOpen(false)}>
              About
            </button>
            <button className="nav-mobile-cta" onClick={() => setOpen(false)}>
              Contact
            </button>
          </div>
        )}
      </nav>
    </>
  );
}
