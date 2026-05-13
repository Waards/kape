"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  className?: string;
  tag?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  splitBy?: "words" | "chars";
}

export default function AnimatedText({
  text,
  className = "",
  tag: Tag = "h2",
  delay = 0,
  splitBy = "words",
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const elements = containerRef.current.querySelectorAll(".anim-item");

    gsap.set(elements, { y: 100, opacity: 0, rotateX: -40 });

    gsap.to(elements, {
      y: 0,
      opacity: 1,
      rotateX: 0,
      duration: 1.2,
      stagger: 0.03,
      ease: "power4.out",
      delay,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    });
  }, [delay]);

  const items = splitBy === "words" ? text.split(" ") : text.split("");

  return (
    <div ref={containerRef} className="overflow-hidden perspective-1000">
      <Tag className={className}>
        {items.map((item, i) => (
          <span
            key={i}
            className="anim-item inline-block mr-[0.25em]"
            style={{ transformOrigin: "center bottom" }}
          >
            {item}
          </span>
        ))}
      </Tag>
    </div>
  );
}
