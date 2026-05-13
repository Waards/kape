"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, Star } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useMousePosition } from "../hooks/useMousePosition";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const cupRef = useRef<HTMLDivElement>(null);
  const mouse = useMousePosition();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const cupX = useSpring(useTransform(mouseX, [-1, 1], [-30, 30]), springConfig);
  const cupY = useSpring(useTransform(mouseY, [-1, 1], [-20, 20]), springConfig);

  useEffect(() => {
    mouseX.set(mouse.normalizedX);
    mouseY.set(mouse.normalizedY);
  }, [mouse, mouseX, mouseY]);

  useEffect(() => {
    if (!headlineRef.current) return;

    const tl = gsap.timeline({ delay: 0.3 });

    tl.from(".hero-eyebrow", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" })
      .from(".hero-headline", { y: 100, opacity: 0, duration: 1.2, ease: "power4.out" }, "-=0.5")
      .from(".hero-sub", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.7")
      .from(".hero-cta", { y: 30, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.5")
      .from(".hero-rating", { scale: 0.8, opacity: 0, duration: 0.6, ease: "back.out(1.7)" }, "-=0.4");
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 noise"
    >
      {/* Ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-emerald-400/30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Background glow */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-emerald-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gold-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-32 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div ref={headlineRef} className="space-y-8">
          <p className="hero-eyebrow text-emerald-400 font-medium tracking-[0.2em] uppercase text-sm font-body">
            Where Every Cup Tells a Story
          </p>

          <h1 className="hero-headline font-display text-6xl md:text-7xl lg:text-8xl font-bold text-cream-50 leading-[0.95] tracking-tight">
            WHAT&apos;S <br />
            <span className="text-gradient italic">YOURS?</span>
          </h1>

          <p className="hero-sub text-cream-300 text-lg md:text-xl max-w-md leading-relaxed font-body">
            Indulge in the perfect blend of coffee and ice — the Frappuccino is your cool coffee escape.
          </p>

          <div className="hero-rating flex items-center gap-4">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className="fill-gold-400 text-gold-400" />
              ))}
            </div>
            <span className="text-cream-200 font-medium font-body">Best Rating</span>
            <span className="text-2xl font-bold text-emerald-400 font-body">$8.6</span>
          </div>

          <div className="hero-cta flex flex-wrap gap-4 pt-4">
            <MagneticButton className="bg-emerald-600 text-white px-8 py-4 rounded-full hover:shadow-[0_0_40px_rgba(0,112,74,0.4)] transition-shadow">
              Add to Cart <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton className="border border-white/20 text-cream-100 px-8 py-4 rounded-full hover:bg-white/5">
              View Menu
            </MagneticButton>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          {/* Vertical text */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block">
            <span
              className="font-display text-8xl font-bold text-transparent tracking-widest"
              style={{
                writingMode: "vertical-rl",
                WebkitTextStroke: "1px rgba(255,255,255,0.15)",
              }}
            >
              FRAPPUCCINO
            </span>
          </div>

          {/* Main cup container */}
          <motion.div
            ref={cupRef}
            className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px]"
            style={{ x: cupX, y: cupY }}
          >
            {/* Steam effects */}
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-8 h-20 bg-gradient-to-t from-white/10 to-transparent rounded-full blur-xl"
                  animate={{
                    y: [0, -40],
                    opacity: [0, 0.3, 0],
                    scaleX: [1, 1.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.8,
                  }}
                />
              ))}
            </div>

            {/* Cup shadow */}
            <motion.div
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/40 rounded-full blur-2xl"
              style={{
                x: useTransform(mouseX, [-1, 1], [20, -20]),
                scale: useTransform(mouseY, [-1, 1], [0.9, 1.1]),
              }}
            />

            {/* Cup image */}
            <div className="relative w-full h-full animate-float">
              <img
                src="/images/4.jpg"
                alt="Premium Iced Coffee"
                className="w-full h-full object-contain drop-shadow-2xl filter brightness-110 contrast-110 rounded-3xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/20 to-transparent pointer-events-none rounded-3xl" />
            </div>

            {/* Floating beans around cup */}
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-8 h-8 rounded-full overflow-hidden opacity-60 blur-[1px]"
                style={{
                  top: `${20 + i * 15}%`,
                  left: i % 2 === 0 ? "-10%" : "90%",
                }}
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 5 + i,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src="/images/1.jpg"
                  alt=""
                  className="w-full h-full object-cover rounded-full"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
