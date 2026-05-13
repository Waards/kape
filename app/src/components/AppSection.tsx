"use client";

import { motion } from "framer-motion";
import { Apple, PlayCircle, Smartphone, Bell, Zap } from "lucide-react";

const features = [
  { icon: Zap, text: "Order Ahead" },
  { icon: Bell, text: "Custom Alerts" },
  { icon: Smartphone, text: "Mobile Pay" },
];

export default function AppSection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-emerald-900 to-emerald-950 noise overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-6">
              Your Coffee, <br />
              <span className="text-gradient">On Demand.</span>
            </h2>
            <p className="text-cream-300 text-lg mb-8 leading-relaxed max-w-md font-body">
              Skip the line and order ahead with our mobile app. Earn rewards,
              customize your drinks, and find your nearest store.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              {features.map((feature) => (
                <div
                  key={feature.text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
                >
                  <feature.icon size={16} className="text-emerald-400" />
                  <span className="text-cream-200 text-sm font-body">{feature.text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-cream-50 text-emerald-950 font-medium font-body"
              >
                <Apple size={20} />
                App Store
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 px-6 py-3 rounded-xl bg-white/10 text-cream-50 font-medium border border-white/20 font-body"
              >
                <PlayCircle size={20} />
                Google Play
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-[580px] rounded-[3rem] border-8 border-emerald-800/50 bg-emerald-900 overflow-hidden shadow-2xl">
              {/* Phone notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-emerald-800/50 rounded-b-2xl z-20" />

              {/* App UI mockup */}
              <div className="absolute inset-0 bg-gradient-to-b from-emerald-800 to-emerald-950 p-6 pt-12">
                <div className="flex items-center justify-between mb-8">
                  <div className="w-8 h-8 rounded-full bg-emerald-600" />
                  <div className="w-8 h-8 rounded-full bg-white/10" />
                </div>

                <div className="space-y-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-3 rounded-xl bg-white/5"
                    >
                      <div className="w-12 h-12 rounded-lg bg-emerald-600/30" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 w-24 bg-white/20 rounded" />
                        <div className="h-2 w-16 bg-white/10 rounded" />
                      </div>
                      <div className="w-8 h-8 rounded-full bg-gold-400/20" />
                    </div>
                  ))}
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="h-14 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-medium font-body">
                    Order Now
                  </div>
                </div>
              </div>

              {/* Reflection */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none" />
            </div>

            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-8 -right-8 w-20 h-20 rounded-2xl bg-emerald-600/20 backdrop-blur-md border border-white/10 flex items-center justify-center"
            >
              <Zap size={24} className="text-emerald-400" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
