"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".quality-word", {
        y: 100,
        opacity: 0,
        rotateX: -40,
        stagger: 0.1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".quality-cup", {
        scale: 0.8,
        opacity: 0,
        rotation: -10,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 50%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.utils.toArray<HTMLElement>(".parallax-bean").forEach((bean, i) => {
        gsap.to(bean, {
          y: -150 * (i % 3 + 1),
          rotation: 360,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1 + i * 0.5,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 noise py-32"
    >
      {/* Floating beans layer */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="parallax-bean absolute w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden opacity-40"
          style={{
            left: `${10 + i * 12}%`,
            top: `${20 + (i % 3) * 25}%`,
            filter: "blur(1px)",
          }}
        >
          <img
            src="/images/1.jpg"
            alt=""
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      ))}

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="overflow-hidden perspective-1000">
              <h2 className="quality-word font-display text-6xl md:text-8xl font-bold text-cream-50 leading-none">
                UNMATCHED
              </h2>
            </div>
            <div className="overflow-hidden perspective-1000">
              <h2 className="quality-word font-display text-6xl md:text-8xl font-bold leading-none">
                <span className="text-gradient-green">QUALITY</span>
              </h2>
            </div>

            <div className="w-24 h-1 bg-gold-400" />

            <p className="text-cream-300 text-lg leading-relaxed max-w-md font-body">
              At Noir Brew, every sip is a journey into a world of rich, aromatic
              coffee perfection. We source the finest beans from sustainable farms
              across the equator.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-emerald-600/20 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-400 font-body">100%</span>
              </div>
              <div>
                <p className="text-cream-50 font-medium font-body">Arabica Beans</p>
                <p className="text-cream-400 text-sm font-body">Ethically Sourced</p>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-emerald-600/10 rounded-full blur-[100px]" />

            <div className="quality-cup relative w-80 h-96 md:w-96 md:h-[500px]">
              <img
                src="/images/3.png"
                alt="Premium Coffee"
                className="w-full h-full object-contain drop-shadow-2xl"
              />

              {/* Glow ring */}
              <div className="absolute inset-0 border-2 border-emerald-400/20 rounded-full scale-110 animate-pulse-glow" />
            </div>
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div className="absolute bottom-0 left-0 right-0 py-6 bg-emerald-800/30 backdrop-blur-sm border-t border-white/5 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              className="mx-8 text-2xl font-display font-bold text-emerald-400/30 tracking-widest"
            >
              NOIR BREW
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
