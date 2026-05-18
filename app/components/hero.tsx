"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./nav";
import Details from "./bitscomponent/details";
const slides = [
  {
    id: 1,
    title: "Chocolate Hills",
    subtitle: "Bohol's iconic rolling landscapes",
    tag: "Nature",
    img: "https://images.unsplash.com/photo-1515511210479-bc02c48ec763?w=900&q=80",
    // ↑ Actual Chocolate Hills, Bohol (by Shing on Unsplash)
    bg: "from-[#3b2f1e] via-[#6b4f2a] to-[#a67c52]",
    accent: "#f4d58d",
    num: "01"
  },
  {
    id: 2,
    title: "Panglao Island",
    subtitle: "White sand and crystal-clear waters",
    tag: "Beach",
    img: "https://images.unsplash.com/photo-1579625197446-3b8c000acfac?w=900&q=80",
    // ↑ Actual Alona Beach, Panglao (by Eduardo Casajús on Unsplash)
    bg: "from-[#005f73] via-[#0a9396] to-[#94d2bd]",
    accent: "#e9edc9",
    num: "02"
  },
  {
    id: 3,
    title: "Loboc River",
    subtitle: "A calm cruise through tropical greenery",
    tag: "River",
    img: "https://images.unsplash.com/photo-1591506557489-e8ca407063e7?w=900&q=80",
    // ↑ Actual Loboc River, Bohol (by Aldrin Brosas on Unsplash)
    bg: "from-[#1b4332] via-[#2d6a4f] to-[#40916c]",
    accent: "#d8f3dc",
    num: "03"
  },
  {
    id: 4,
    title: "Hinagdanan Cave",
    subtitle: "Hidden limestone beauty underground",
    tag: "Cave",
    img: "https://images.unsplash.com/photo-1520962922320-2038eebab146?w=900&q=80",
    // ↑ Limestone cave with stalactites — matches Hinagdanan's character
    bg: "from-[#1d3557] via-[#274c77] to-[#457b9d]",
    accent: "#a8dadc",
    num: "04"
  },
  {
    id: 5,
    title: "Balicasag Island",
    subtitle: "Diving paradise with vibrant coral reefs",
    tag: "Island",
    img: "https://images.unsplash.com/photo-1628341854537-467051b49414?w=900&q=80",
    // ↑ Sea turtle over coral reef — matches Balicasag's famous marine life
    bg: "from-[#023047] via-[#126782] to-[#219ebc]",
    accent: "#8ecae6",
    num: "05"
  }
];

const TRANSITION_MS = 700;
const CARD_TRANSITION =
  "width 700ms cubic-bezier(0.4, 0, 0.2, 1), min-width 700ms cubic-bezier(0.4, 0, 0.2, 1)";

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const containerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const numRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  // Preload images for smoother transitions
  useEffect(() => {
    const imagePromises = slides.map((slide) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.src = slide.img;
        img.onload = resolve;
        img.onerror = resolve;
      });
    });

    Promise.all(imagePromises).then(() => {
      setImagesLoaded(true);
    });
  }, []);

  // Initial reveal animation
  useEffect(() => {
    if (!imagesLoaded) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Kill existing scroll trigger if any
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.3
      });

      timelineRef.current = tl;

      tl.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 }
      )
        .fromTo(
          numRef.current,
          { x: -80, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.2 },
          "-=0.3"
        )
        .fromTo(
          tagRef.current,
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9 },
          "-=0.9"
        )
        .fromTo(
          titleRef.current,
          { y: 100, opacity: 0, rotation: 0.5 },
          { y: 0, opacity: 1, rotation: 0, duration: 1.3 },
          "-=0.8"
        )
        .fromTo(
          subtitleRef.current,
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          "-=0.8"
        )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, transformOrigin: "left center" },
          "-=0.6"
        )
        .fromTo(
          thumbsRef.current,
          { x: 120, opacity: 0 },
          { x: 0, opacity: 1, duration: 1.2, ease: "power4.out" },
          "-=0.9"
        );

      // Parallax scroll effect
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
        onUpdate: (self) => {
          gsap.to(containerRef.current, {
            y: -self.progress * 15,
            duration: 0
          });
        }
      });
    });

    return () => {
      ctx.revert();
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
      }
    };
  }, [imagesLoaded]);

  // Smooth scroll to active card
  const scrollToActiveCard = useCallback((index: number) => {
    const strip = thumbsRef.current;
    if (!strip) return;

    requestAnimationFrame(() => {
      setTimeout(() => {
        const card = cardRefs.current[index];
        if (!card) return;

        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const containerCenter = strip.clientWidth / 2;
        const scrollTarget = cardCenter - containerCenter;

        strip.scrollTo({
          left: Math.max(0, scrollTarget),
          behavior: "smooth"
        });
      }, TRANSITION_MS + 50);
    });
  }, []);

  useEffect(() => {
    scrollToActiveCard(active);
  }, [active, scrollToActiveCard]);

  const changeSlide = useCallback(
    (idx: number) => {
      if (idx === active || isTransitioning) return;
      setIsTransitioning(true);

      // Kill any ongoing animations
      gsap.killTweensOf([
        titleRef.current,
        subtitleRef.current,
        tagRef.current,
        numRef.current,
        bgImageRef.current
      ]);

      const exitDuration = 0.4;
      const enterDuration = 0.8;

      const tl = gsap.timeline({
        onComplete: () => {
          setActive(idx);
          setIsTransitioning(false);
        }
      });

      // Smooth exit animation
      tl.to(
        [titleRef.current, subtitleRef.current, tagRef.current, numRef.current],
        {
          y: -40,
          opacity: 0,
          duration: exitDuration,
          stagger: 0.03,
          ease: "power3.in"
        }
      )
        .to(
          bgImageRef.current,
          {
            scale: 1.05,
            opacity: 0,
            duration: exitDuration * 1.5,
            ease: "power2.inOut"
          },
          0
        )
        .set(
          [
            numRef.current,
            tagRef.current,
            titleRef.current,
            subtitleRef.current
          ],
          { y: 50, opacity: 0 }
        )
        // Smooth enter animation
        .to(bgImageRef.current, {
          scale: 1,
          opacity: 1,
          duration: enterDuration,
          ease: "power2.out"
        })
        .fromTo(
          [
            numRef.current,
            tagRef.current,
            titleRef.current,
            subtitleRef.current
          ],
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: enterDuration,
            stagger: 0.08,
            ease: "power3.out"
          },
          `-=${enterDuration * 0.8}`
        );
    },
    [active, isTransitioning]
  );

  const s = slides[active];

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen  items-stretch overflow-hidden font-sans"
      style={{ willChange: "transform" }}
    >
      <Navbar />
      {/* Background with smooth transition */}
      <div
        ref={bgRef}
        key={`bg-${active}`}
        className={`absolute inset-0 bg-gradient-to-br ${s.bg} transition-all duration-1000 ease-out`}
      />

      {/* Background image with zoom effect */}
      <div
        ref={bgImageRef}
        key={`img-${active}`}
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          backgroundImage: `
    linear-gradient(to top, rgba(0, 0, 0, 0.82), rgba(0,0,0,0.2)),
    url(${s.img})
  `,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.85,
          willChange: "transform, opacity"
        }}
      />

      {/* Enhanced noise grain overlay */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.8'/%3E%3C/svg%3E")`
        }}
      />

      {/* Vignette overlay for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.3) 100%)"
        }}
      />

      <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center px-10 lg:px-20 py-20 gap-6">
          <div
            ref={numRef}
            className="text-[10rem] leading-none font-black select-none transition-all duration-700"
            style={{
              color: s.accent,
              opacity: 0.12,
              textShadow: `0 0 80px ${s.accent}40`,
              willChange: "transform, opacity"
            }}
          >
            {s.num}
          </div>

          <div className="-mt-20 flex flex-col gap-4">
            <span
              ref={tagRef}
              className="inline-block text-xs tracking-[0.3em] uppercase px-4 py-1.5 rounded-full border w-fit backdrop-blur-sm transition-all duration-500"
              style={{
                color: s.accent,
                borderColor: `${s.accent}66`,
                backgroundColor: `${s.accent}10`,
                willChange: "transform, opacity"
              }}
            >
              {s.tag}
            </span>

            <h1
              ref={titleRef}
              className="text-5xl lg:text-7xl font-extrabold text-white leading-none tracking-tight transition-all duration-500"
              style={{
                textShadow: `0 4px 30px ${s.accent}40`,
                willChange: "transform, opacity"
              }}
            >
              {s.title}
            </h1>

            <div
              ref={lineRef}
              className="h-px w-24 origin-left transition-all duration-500"
              style={{
                background: `linear-gradient(to right, ${s.accent}, ${s.accent}00)`,
                willChange: "transform"
              }}
            />

            <p
              ref={subtitleRef}
              className="text-lg text-white/70 max-w-sm leading-relaxed font-light transition-all duration-500"
              style={{ willChange: "transform, opacity" }}
            >
              {s.subtitle}
            </p>
          </div>

          {/* Enhanced dot indicators */}
          <div className="flex gap-3 mt-6">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => changeSlide(i)}
                className="h-1.5 rounded-full transition-all duration-700 ease-out hover:opacity-100"
                style={{
                  width: i === active ? "3rem" : "0.75rem",
                  background:
                    i === active
                      ? `linear-gradient(to right, ${s.accent}, ${s.accent}cc)`
                      : "rgba(255,255,255,0.3)",
                  opacity: i === active ? 1 : 0.6
                }}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT: Image strip */}
        <div className="relative flex flex-col items-center justify-center py-16 px-6 lg:px-10 overflow-hidden">
          <div
            ref={thumbsRef}
            className="flex flex-row gap-3 w-full overflow-x-auto pb-2 scroll-smooth"
            style={
              {
                scrollbarWidth: "none",
                scrollBehavior: "smooth"
              } as React.CSSProperties
            }
          >
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                onClick={() => changeSlide(i)}
                className="group relative flex-shrink-0 rounded-2xl overflow-hidden focus:outline-none transform-gpu"
                style={{
                  width: i === active ? "42%" : "16%",
                  minWidth: i === active ? 220 : 90,
                  height: "40vh",
                  maxHeight: "600px",
                  transition: CARD_TRANSITION,
                  willChange: "width, min-width"
                }}
              >
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div
                  className="absolute inset-0 transition-all duration-500 ease-out"
                  style={{
                    background:
                      i === active
                        ? `linear-gradient(to top, ${slide.accent}cc 0%, ${slide.accent}00 50%, transparent 100%)`
                        : `linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)`
                  }}
                />

                {/* Card info */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between transition-all duration-500">
                  <span
                    className="text-sm font-bold text-white truncate transition-all duration-300"
                    style={{ textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}
                  >
                    {slide.title}
                  </span>
                  <span
                    className="text-xs font-mono ml-2 flex-shrink-0 transition-all duration-300"
                    style={{
                      color: slide.accent,
                      textShadow: "0 1px 4px rgba(0,0,0,0.5)"
                    }}
                  >
                    {slide.num}
                  </span>
                </div>

                {/* Active card border */}
                {i === active && (
                  <div
                    className="absolute inset-0 rounded-2xl pointer-events-none transition-all duration-500"
                    style={{
                      boxShadow: `inset 0 0 0 2px ${slide.accent}, 0 0 30px ${slide.accent}20`
                    }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
        <div className="flex justify-center mt-5">
          <Details />
        </div>
      </div>
      {/* <div>
        <BounceCards/>
      </div> */}
      {/* Enhanced progress bar */}
      {/* <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/5 backdrop-blur-sm">
        <div
          className="h-full transition-all duration-1000 ease-out"
          style={{
            width: `${((active + 1) / slides.length) * 100}%`,
            background: `linear-gradient(to right, ${s.accent}, ${s.accent}cc)`,
            boxShadow: `0 0 10px ${s.accent}80`
          }}
        />

      </div> */}
    </section>
  );
}
