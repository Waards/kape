"use client";

import { motion } from "framer-motion";
import { Crown, Gift, Star, Coffee, ArrowRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

const benefits = [
  { icon: Star, label: "Earn Stars", desc: "Collect points with every purchase" },
  { icon: Gift, label: "Free Drinks", desc: "Redeem rewards at any location" },
  { icon: Crown, label: "VIP Events", desc: "Exclusive tastings and previews" },
  { icon: Coffee, label: "Birthday Treat", desc: "Free drink on your special day" },
];

export default function MembershipSection() {
  return (
    <section
      id="membership"
      className="relative py-32 bg-emerald-950 overflow-hidden noise"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden glass-strong p-8 md:p-16"
        >
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold-400/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-600/20 rounded-full blur-[80px]" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-400/10 border border-gold-400/20 mb-6">
                <Crown size={16} className="text-gold-400" />
                <span className="text-gold-400 text-sm font-medium font-body">
                  Rewards Program
                </span>
              </div>

              <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-6 leading-tight">
                Join the Club. <br />
                <span className="text-gradient">Earn More.</span>
              </h2>

              <p className="text-cream-300 text-lg mb-8 leading-relaxed font-body">
                Become a member and start earning Stars today. The more you visit,
                the more rewarding it gets.
              </p>

              <div className="flex flex-wrap gap-4">
                <MagneticButton className="bg-gold-400 text-emerald-950 px-8 py-4 rounded-full font-bold hover:shadow-[0_0_40px_rgba(212,175,55,0.3)]">
                  Join Now <ArrowRight size={18} />
                </MagneticButton>
                <MagneticButton className="border border-white/20 text-cream-100 px-8 py-4 rounded-full">
                  Learn More
                </MagneticButton>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
                >
                  <benefit.icon
                    size={24}
                    className="text-emerald-400 mb-3 group-hover:text-gold-400 transition-colors"
                  />
                  <h3 className="text-cream-50 font-medium mb-1 font-body">
                    {benefit.label}
                  </h3>
                  <p className="text-cream-400 text-sm font-body">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="mt-20 overflow-hidden py-8 border-y border-white/5">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className="mx-12 text-6xl font-display font-bold text-emerald-800/50 tracking-wider"
            >
              REWARDS
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
