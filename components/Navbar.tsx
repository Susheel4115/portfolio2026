"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [showResume, setShowResume] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#projects", label: "Projects", emoji: "🚀" },
    { href: "#skills", label: "Skills", emoji: "⚡" },
    { href: "#accounts", label: "CP Profiles", emoji: "🏆" },
    { href: "#contact", label: "Contact", emoji: "📬" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 glass-strong"
      >
        <div className="container mx-auto flex items-center justify-between px-6 py-3">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-emerald-500/30 group-hover:ring-emerald-400/60 transition-all">
              <Image
                src="/profile-pic.png"
                alt="Susheel Kumar"
                fill
                className="object-cover"
              />
            </div>
            <span className="font-mono font-semibold text-white text-sm tracking-wide group-hover:text-emerald-400 transition-colors hidden sm:block">
              Susheel Kumar
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-mono text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
              >
                <span className="mr-1.5">{link.emoji}</span>
                {link.label}
              </a>
            ))}
            <button
              onClick={() => setShowResume(true)}
              className="px-3 py-2 text-sm font-mono text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
            >
              <span className="mr-1.5">📄</span>Resume
            </button>
          </nav>

          <a
            href="#contact"
            className="hidden md:block text-xs font-mono px-4 py-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-500 text-white hover:from-emerald-500 hover:to-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
          >
            Hire Me
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-gray-400 hover:text-white"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t border-white/5"
            >
              <div className="px-6 py-4 flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-mono text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
                  >
                    {link.emoji} {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Resume Modal */}
      <AnimatePresence>
        {showResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowResume(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-white mb-3">Resume 📄</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Drop your requirements in the contact form with your email, and
                I&apos;ll send you my resume tailored to the role.
              </p>
              <div className="flex gap-3">
                <a
                  href="#contact"
                  onClick={() => setShowResume(false)}
                  className="flex-1 text-center py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-colors"
                >
                  Go to Contact
                </a>
                <button
                  onClick={() => setShowResume(false)}
                  className="px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 text-sm hover:text-white hover:bg-white/10 transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
