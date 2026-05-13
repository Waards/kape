"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const popularDrinks = [
  {
    id: 1,
    name: "Mocha Brew",
    price: "$7.00",
    image: "/images/mocha-frapp.jpg",
    badge: "POPULAR",
  },
  {
    id: 2,
    name: "Vanilla Latte",
    price: "$6.50",
    image: "/images/vanilla-bean.jpg",
  },
  {
    id: 3,
    name: "Cold Brew",
    price: "$5.50",
    image: "/images/3.png",
  },
];

export default function PopularGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll(".popular-card");

    gsap.from(cards, {
      y: 80,
      opacity: 0,
      scale: 0.9,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-emerald-950 noise overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-center mb-16">
          <div className="px-8 py-3 bg-gradient-to-r from-transparent via-emerald-800/50 to-transparent border-y border-emerald-700/30">
            <span className="text-emerald-400 font-medium tracking-[0.3em] uppercase text-sm font-body">
              Popular
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {popularDrinks.map((drink) => (
            <motion.div
              key={drink.id}
              className="popular-card group relative"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="relative rounded-3xl overflow-hidden glass glow-hover">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-transparent to-transparent" />

                  {drink.badge && (
                    <div className="absolute top-4 left-4 px-4 py-1 bg-emerald-600 text-white text-xs font-bold rounded-full">
                      {drink.badge}
                    </div>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute bottom-4 right-4 p-3 rounded-full bg-cream-50 text-emerald-950 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ShoppingCart size={20} />
                  </motion.button>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-xl font-bold text-cream-50">
                      {drink.name}
                    </h3>
                    <span className="text-lg font-bold text-emerald-400 font-body">
                      {drink.price}
                    </span>
                  </div>
                  <button className="w-full py-3 rounded-full border border-emerald-600/30 text-emerald-400 text-sm font-medium hover:bg-emerald-600 hover:text-white transition-all duration-300 font-body">
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
