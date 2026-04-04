"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative min-h-screen flex items-center">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 py-20 mt-16 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 text-center md:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-6"
            >
              Available for opportunities
            </motion.div>

            <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Hi, I&apos;m{" "}
              <span className="text-gradient-green">{personalInfo.name}</span>
              <br />
              <span className="text-gray-400 text-2xl sm:text-3xl lg:text-4xl font-normal">
                I build amazing web apps
              </span>
            </h1>

            <p className="text-gray-400 text-base lg:text-lg leading-relaxed max-w-xl mb-8 font-mono text-sm">
              {personalInfo.bio}
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="px-7 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-mono text-sm font-medium shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-shadow"
              >
                Work With Me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="#projects"
                className="px-7 py-3 rounded-xl glass-card text-purple-400 font-mono text-sm font-medium hover:text-purple-300"
              >
                See My Work
              </motion.a>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8 mt-10 justify-center md:justify-start"
            >
              {[
                { label: "Projects", value: "10+" },
                { label: "Problems Solved", value: "300+" },
                { label: "Technologies", value: "12+" },
              ].map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs font-mono text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden md:block"
          >
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-500/20 via-transparent to-purple-500/20 animate-spin" style={{ animationDuration: "15s" }} />
              <div className="absolute inset-2 rounded-full bg-[#0a0f1c]" />
              <div className="absolute inset-4 rounded-full overflow-hidden ring-2 ring-white/10">
                <Image
                  src="/profile-pic.png"
                  alt="Susheel Kumar"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                  priority
                />
              </div>
            </div>
            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-2 -right-2 px-4 py-2 rounded-xl glass-card text-xs font-mono text-emerald-400"
            >
              Next.js + TypeScript
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
