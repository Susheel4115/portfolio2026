"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { personalInfo, socialLinks } from "@/lib/data";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      // Using Netlify forms or a custom API endpoint
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        setStatus("error");
      }
    } catch {
      // Fallback: open mailto
      window.location.href = `mailto:${socialLinks.email}?subject=Portfolio Contact from ${name}&body=${message}`;
      setStatus("sent");
    }
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono mb-4">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Let&apos;s Work Together
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Map / Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl overflow-hidden"
          >
            <div className="h-48 relative">
              <iframe
                width="100%"
                height="100%"
                title="map"
                style={{ filter: "brightness(0.7) contrast(1.2) saturate(0)" }}
                src="https://www.google.com/maps/embed/v1/place?q=vijayawada+india&key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8"
              />
            </div>
            <div className="p-6 space-y-4">
              <div>
                <h3 className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1">Address</h3>
                <p className="text-sm text-gray-300">{personalInfo.address}</p>
              </div>
              <div>
                <h3 className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1">Email</h3>
                <a href={`mailto:${socialLinks.email}`} className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors">
                  {socialLinks.email}
                </a>
              </div>
              <div>
                <h3 className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1">Phone</h3>
                <p className="text-sm text-gray-300">{socialLinks.phone}</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 flex flex-col gap-4"
          >
            <div>
              <label className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1.5 block">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-mono placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1.5 block">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-mono placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-1.5 block">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-mono placeholder:text-gray-600 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 outline-none transition-all resize-none"
                placeholder="Your project details..."
              />
            </div>
            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 rounded-xl font-mono text-sm font-medium transition-all ${
                status === "sent"
                  ? "bg-emerald-600 text-white"
                  : status === "error"
                  ? "bg-red-600 text-white"
                  : "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white hover:from-emerald-500 hover:to-emerald-400 shadow-lg shadow-emerald-500/20"
              }`}
            >
              {status === "sending"
                ? "Sending..."
                : status === "sent"
                ? "Message Sent! ✓"
                : status === "error"
                ? "Failed — Try Again"
                : "Send Message"}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
