"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedCup() {
  const cupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cupRef.current) return;

    const cup = cupRef.current;

    // Main journey timeline - cup travels through entire page
    const journeyTl = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5,
      },
    });

    journeyTl
      .fromTo(
        cup,
        { x: "15vw", y: "10vh", scale: 1, rotation: -5, opacity: 1 },
        { x: "5vw", y: "30vh", scale: 0.85, rotation: 3, opacity: 1, duration: 0.25, ease: "none" }
      )
      .to(cup, {
        x: "-10vw",
        y: "55vh",
        scale: 0.7,
        rotation: -4,
        duration: 0.25,
        ease: "none",
      })
      .to(cup, {
        x: "8vw",
        y: "80vh",
        scale: 0.6,
        rotation: 5,
        duration: 0.25,
        ease: "none",
      })
      .to(cup, {
        x: "-5vw",
        y: "110vh",
        scale: 0.5,
        rotation: -2,
        opacity: 0.3,
        duration: 0.25,
        ease: "none",
      });

    return () => {
      journeyTl.kill();
    };
  }, []);

  return (
    <div
      ref={cupRef}
      className="fixed top-0 left-0 z-40 pointer-events-none hidden lg:block"
      style={{ willChange: "transform" }}
    >
      <div className="relative w-48 h-64">
        {/* Dynamic shadow */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-6 bg-black/50 rounded-full blur-xl" />

        {/* The cup */}
        <img
          src="/images/2.png"
          alt="Featured Cup"
          className="w-full h-full object-contain drop-shadow-2xl filter brightness-110 contrast-110 rounded-3xl"
        />

        {/* Subtle glow */}
        <div className="absolute inset-0 bg-emerald-400/10 rounded-full blur-3xl scale-150" />
      </div>
    </div>
  );
}
