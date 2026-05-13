"use client";

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const drinks = [
  {
    id: 1,
    name: "Caramel Latte",
    price: "$6.50",
    image: "/images/4.jpg",
    ingredients: ["Espresso", "Caramel", "Steamed Milk", "Foam"],
    tags: ["Milk", "Cream", "Toppings"],
  },
  {
    id: 2,
    name: "Mocha Frapp",
    price: "$7.20",
    image: "/images/mocha-frapp.jpg",
    ingredients: ["Coffee", "Chocolate", "Ice", "Whipped Cream"],
    tags: ["Milk", "Cream", "Toppings"],
    featured: true,
  },
  {
    id: 3,
    name: "Vanilla Bean",
    price: "$6.80",
    image: "/images/vanilla-bean.jpg",
    ingredients: ["Vanilla", "Coffee", "Ice", "Cream"],
    tags: ["Milk", "Cream", "Toppings"],
  },
  {
    id: 4,
    name: "Hazelnut Brew",
    price: "$5.90",
    image: "/images/hazelnut-brew.jpg",
    ingredients: ["Hazelnut", "Cold Brew", "Ice", "Oat Milk"],
    tags: ["Oat", "Cream", "Toppings"],
  },
  {
    id: 5,
    name: "Espresso Tonic",
    price: "$5.50",
    image: "/images/espresso-tonic.jpg",
    ingredients: ["Espresso", "Tonic Water", "Ice", "Lime"],
    tags: ["Light", "Citrus", "Refresh"],
  },
  {
    id: 6,
    name: "Iced Coffee",
    price: "$5.80",
    image: "/images/7_Iced_coffee_background_Images_Free.png",
    ingredients: ["Cold Brew", "Ice", "Cream", "Sugar"],
    tags: ["Cold", "Refreshing", "Classic"],
  },
];

export default function DrinksCarousel() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(1);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!section || !scrollContainer) return;

    const scrollWidth = scrollContainer.scrollWidth - window.innerWidth;

    const tween = gsap.to(scrollContainer, {
      x: -scrollWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${scrollWidth}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const newIndex = Math.round(progress * (drinks.length - 1));
          setActiveIndex(newIndex);
        },
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === section) t.kill();
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="drinks"
      className="relative min-h-screen bg-emerald-950 overflow-hidden noise"
    >
      {/* Section header */}
      <div className="absolute top-12 left-6 z-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex gap-2 mb-4 flex-wrap"
        >
          {["DRINKS", "FOOD", "AT HOME", "MERCHANDISE"].map((tab, i) => (
            <button
              key={tab}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                i === 0
                  ? "bg-cream-50 text-emerald-950"
                  : "bg-white/5 text-cream-300 hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </motion.div>
      </div>

      <div
        ref={scrollContainerRef}
        className="flex items-center h-screen gap-8 px-[20vw] py-20"
        style={{ width: "max-content" }}
      >
        {drinks.map((drink, index) => {
          const isActive = index === activeIndex;
          const isHovered = hoveredId === drink.id;

          return (
            <motion.div
              key={drink.id}
              className={`relative flex-shrink-0 w-[320px] md:w-[380px] transition-all duration-500 ${
                isActive ? "scale-110 z-10" : "scale-95 opacity-70"
              }`}
              onMouseEnter={() => setHoveredId(drink.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-empty-card={drink.id === 6 ? true : undefined}
              data-first-card={drink.id === 1 ? true : undefined}
            >
              <div
                className={`relative rounded-3xl overflow-hidden glass glow-hover p-6 transition-all duration-500 ${
                  isActive ? "bg-emerald-800/40" : ""
                }`}
              >
                {/* Dynamic lighting follow */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 to-transparent pointer-events-none"
                  animate={{
                    opacity: isHovered ? 0.6 : 0,
                  }}
                />

                <div className="relative h-64 mb-6 rounded-2xl overflow-hidden bg-emerald-900/50 drink-image">
                  <img
                    src={drink.image}
                    alt={drink.name}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  {drink.featured && (
                    <div className="absolute top-3 right-3 px-3 py-1 bg-gold-400 text-emerald-950 text-xs font-bold rounded-full">
                      BESTSELLER
                    </div>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-cream-50 mb-2">
                  {drink.name}
                </h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {drink.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-white/5 text-cream-300 text-xs border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mb-4"
                    >
                      <div className="flex flex-wrap gap-2">
                        {drink.ingredients.map((ing) => (
                          <span
                            key={ing}
                            className="px-3 py-1 rounded-full bg-emerald-600/20 text-emerald-400 text-xs"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-2xl font-bold text-cream-50">
                    {drink.price}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-600/30"
                  >
                    <Plus size={20} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
