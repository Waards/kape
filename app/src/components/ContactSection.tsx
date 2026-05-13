"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="contact"
      className="relative py-32 bg-emerald-950 noise overflow-hidden"
    >
      {/* Large background text */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
        <span className="font-display text-[20vw] font-bold text-emerald-900/30 whitespace-nowrap leading-none block">
          CONTACT
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-8">
              Get in Touch
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-cream-400 text-sm mb-2 uppercase tracking-wider font-body">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-emerald-500 transition-colors font-body"
                />
              </div>
              <div>
                <label className="block text-cream-400 text-sm mb-2 uppercase tracking-wider font-body">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-emerald-500 transition-colors font-body"
                />
              </div>
              <div>
                <label className="block text-cream-400 text-sm mb-2 uppercase tracking-wider font-body">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="How can we help?"
                  className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-emerald-500 transition-colors resize-none font-body"
                />
              </div>

              <MagneticButton className="w-full bg-emerald-600 text-white py-4 rounded-xl font-medium hover:shadow-[0_0_40px_rgba(0,112,74,0.3)]">
                {submitted ? "Message Sent!" : "Submit"} <Send size={18} />
              </MagneticButton>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass rounded-3xl p-8 md:p-12">
              <h3 className="font-display text-3xl font-bold text-cream-50 mb-4">
                Thank You!
              </h3>
              <p className="text-cream-300 leading-relaxed mb-8 font-body">
                We appreciate your interest in Noir Brew. Our team will get back
                to you within 24 hours.
              </p>
              <div className="w-16 h-16 rounded-full bg-emerald-600/20 flex items-center justify-center">
                <ArrowRight size={24} className="text-emerald-400" />
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Mail, text: "hello@noirbrew.com" },
                { icon: Phone, text: "+1 (555) 000-0000" },
                { icon: MapPin, text: "3500 Pennsylvania Ave, NY" },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="p-2 rounded-lg bg-emerald-600/20 text-emerald-400">
                    <item.icon size={18} />
                  </div>
                  <span className="text-cream-200 font-body">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Newsletter */}
            <div className="glass rounded-2xl p-6">
              <h4 className="text-cream-50 font-medium mb-4 font-body">Subscribe</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-cream-50 placeholder:text-cream-600 focus:outline-none focus:border-emerald-500 text-sm font-body"
                />
                <button className="px-4 py-3 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
