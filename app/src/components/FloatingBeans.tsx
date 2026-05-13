"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const beans = [
  { id: 1, x: "10%", y: "20%", size: 24, speed: 1, blur: 0 },
  { id: 2, x: "85%", y: "15%", size: 32, speed: 1.5, blur: 1 },
  { id: 3, x: "75%", y: "45%", size: 20, speed: 0.8, blur: 2 },
  { id: 4, x: "15%", y: "60%", size: 28, speed: 1.2, blur: 0 },
  { id: 5, x: "90%", y: "70%", size: 36, speed: 1.8, blur: 1 },
  { id: 6, x: "5%", y: "85%", size: 22, speed: 1, blur: 2 },
  { id: 7, x: "50%", y: "30%", size: 16, speed: 0.6, blur: 3 },
  { id: 8, x: "60%", y: "80%", size: 30, speed: 1.4, blur: 1 },
  { id: 9, x: "30%", y: "10%", size: 26, speed: 1.1, blur: 0 },
  { id: 10, x: "95%", y: "55%", size: 18, speed: 0.9, blur: 2 },
];

export default function FloatingBeans() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const beanElements = Array.from(
      containerRef.current.querySelectorAll(".floating-bean")
    ) as HTMLElement[];

    beanElements.forEach((beanEl, i) => {
      const speed = beans[i]?.speed || 1;

      // For first 4 beans - cinematic catch animation into the card
      if (i < 4) {
        gsap.to(beanEl, {
          scrollTrigger: {
            trigger: "#drinks",
            start: "top 85%",
            end: "top 35%",
            scrub: 1.2,
            onUpdate: (self) => {
              const progress = self.progress;
              const firstCard = document.querySelector("[data-first-card]");

              if (firstCard) {
                const imageElement = firstCard.querySelector(".drink-image") as HTMLElement;
                if (imageElement) {
                  const imageRect = imageElement.getBoundingClientRect();
                  
                  // Calculate center of the image
                  const centerX = imageRect.left + imageRect.width / 2;
                  const centerY = imageRect.top + imageRect.height / 2;
                  
                  // Create circular convergence pattern
                  const angle = (i / 4) * Math.PI * 2;
                  const radius = 100 * (1 - progress);
                  
                  const offsetX = Math.cos(angle) * radius;
                  const offsetY = Math.sin(angle) * radius;
                  
                  const finalX = centerX + offsetX - 12;
                  const finalY = centerY + offsetY - 12;
                  
                  // Apply cinematic transformations
                  beanEl.style.position = "fixed";
                  beanEl.style.left = finalX + "px";
                  beanEl.style.top = finalY + "px";
                  beanEl.style.opacity = String(Math.max(0, 0.4 + progress * 0.6));
                  beanEl.style.zIndex = String(1000 + Math.floor(progress * 200));
                  beanEl.style.transform = `scale(${0.7 + progress * 0.3}) rotate(${progress * 720}deg)`;
                }
              }
            },
          },
        });
      } else {
        // Regular floating animation for other beans
        gsap.to(beanEl, {
          y: -200 * speed,
          rotation: 180 * speed,
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1 + speed,
          },
        });

        gsap.to(beanEl, {
          x: "random(-30, 30)",
          duration: 4 + speed * 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-50 hidden lg:block"
      style={{ overflow: "visible" }}
    >
      {beans.map((bean) => (
        <div
          key={bean.id}
          className="floating-bean absolute rounded-full overflow-hidden opacity-50"
          style={{
            left: bean.x,
            top: bean.y,
            width: bean.size,
            height: bean.size,
            filter: `blur(${bean.blur}px)`,
            willChange: "transform, opacity, left, top, z-index",
          }}
        >
          <img
            src="/images/1.jpg"
            alt=""
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      ))}
    </div>
  );
}
