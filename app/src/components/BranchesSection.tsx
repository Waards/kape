"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

const branches = [
  {
    city: "New York",
    address: "3500 Pennsylvania Avenue NW, Manhattan, NY 20007",
    hours: "6:00 AM - 10:00 PM",
    phone: "+1 (555) 123-4567",
  },
  {
    city: "Los Angeles",
    address: "8920 Sunset Boulevard, Hollywood, CA 90069",
    hours: "5:30 AM - 11:00 PM",
    phone: "+1 (555) 987-6543",
  },
  {
    city: "Chicago",
    address: "224 South Michigan Avenue, Downtown, IL 60604",
    hours: "6:00 AM - 9:30 PM",
    phone: "+1 (555) 456-7890",
  },
  {
    city: "Miami",
    address: "1450 Ocean Drive, South Beach, FL 33139",
    hours: "5:00 AM - 12:00 AM",
    phone: "+1 (555) 234-5678",
  },
];

export default function BranchesSection() {
  return (
    <section className="relative py-32 bg-gradient-to-b from-emerald-950 to-emerald-900 noise">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Vertical title */}
          <div className="lg:w-24 flex-shrink-0">
            <h2
              className="font-display text-5xl font-bold text-emerald-400/30 lg:sticky lg:top-32"
              style={{
                writingMode: "vertical-rl",
                textOrientation: "mixed",
              }}
            >
              OUR BRANCHES
            </h2>
          </div>

          <div className="flex-1 grid md:grid-cols-2 gap-6">
            {branches.map((branch, i) => (
              <motion.div
                key={branch.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl overflow-hidden glass card-lift p-6"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-600/10 rounded-full blur-3xl group-hover:bg-emerald-600/20 transition-colors" />

                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-emerald-600/20 text-emerald-400">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-cream-50 mb-1">
                        {branch.city}
                      </h3>
                      <p className="text-cream-400 text-sm leading-relaxed font-body">
                        {branch.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-cream-300 font-body">
                    <div className="flex items-center gap-2">
                      <Clock size={14} className="text-emerald-400" />
                      <span>{branch.hours}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-emerald-400" />
                      <span>{branch.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-600 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-12"
          viewport={{ once: true }}
        >
          <button className="text-cream-300 hover:text-emerald-400 transition-colors text-sm font-medium tracking-wide uppercase font-body">
            View All Locations &rarr;
          </button>
        </motion.div>
      </div>
    </section>
  );
}
