"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section id="accounts" className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono mb-4">
            Competitive Programming
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            CP Profiles
          </h2>
          <p className="text-gray-500 font-mono text-sm max-w-md mx-auto">
            My competitive programming journey and stats.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-6 max-w-3xl mx-auto">
          {testimonials.map((item, i) => (
            <motion.a
              key={item.quote}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="glass-card rounded-2xl p-8 flex-1 min-w-[260px] max-w-sm text-center group"
            >
              <div className="relative w-16 h-16 mx-auto mb-6 rounded-xl overflow-hidden bg-white/10 p-2">
                <Image
                  src={item.image}
                  alt={item.quote}
                  fill
                  className="object-contain p-1"
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                {item.quote}
              </h3>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="text-sm font-mono text-gray-400">{item.name}</span>
                <span className="text-2xl font-bold text-emerald-400">{item.company}</span>
              </div>
              <div className="mt-4 text-xs font-mono text-purple-400 group-hover:text-purple-300 transition-colors">
                Click to view profile →
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
