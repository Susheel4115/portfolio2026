"use client";

import { motion } from "framer-motion";
import { socialLinks, personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-gray-600">
            &copy; {new Date().getFullYear()} {personalInfo.fullName}. Built with{" "}
            <span className="text-emerald-500">Next.js</span> &{" "}
            <span className="text-purple-400">Tailwind CSS</span>.
          </p>
          <div className="flex items-center gap-6">
            <motion.a
              whileHover={{ y: -2 }}
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-gray-500 hover:text-white transition-colors"
            >
              GitHub
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-gray-500 hover:text-white transition-colors"
            >
              LinkedIn
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              href={`mailto:${socialLinks.email}`}
              className="text-xs font-mono text-gray-500 hover:text-white transition-colors"
            >
              Email
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
