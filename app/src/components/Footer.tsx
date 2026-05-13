"use client";

import { motion } from "framer-motion";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";

const links = {
  Company: ["About Us", "Careers", "Investor Relations", "Newsroom"],
  Products: ["Coffee", "Menu", "Delivery", "Gift Cards"],
  Support: ["Help Center", "Contact Us", "Store Locator", "Feedback"],
};

export default function Footer() {
  return (
    <footer className="relative bg-emerald-950 border-t border-white/5 pt-20 pb-10 noise">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center">
                <span className="text-cream-50 font-bold text-lg font-display">N</span>
              </div>
              <span className="font-display text-xl font-bold text-cream-50">
                NOIR BREW
              </span>
            </div>
            <p className="text-cream-400 text-sm leading-relaxed font-body">
              Crafting extraordinary coffee experiences since 2024. Every cup tells
              a story.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="p-2 rounded-full bg-white/5 text-cream-400 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-cream-50 font-medium mb-4 font-body">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-cream-400 hover:text-emerald-400 transition-colors text-sm font-body line-reveal"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream-600 text-sm font-body">
            &copy; 2024 Noir Brew Coffee Company. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-cream-600 font-body">
            <a href="#" className="hover:text-cream-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-cream-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cream-400 transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
