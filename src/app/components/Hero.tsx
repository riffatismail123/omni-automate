"use client";
import { motion } from "framer-motion";
import GradientButton from "./GradientButton";

export default function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 to-pink-400">
          Agentic Automation Dashboard
        </h1>
        <p className="mt-6 text-white/90 text-lg">
          Integrate multiple AI services, orchestrate tasks, and gain actionable insights in real-time.
        </p>
        <div className="mt-10 flex gap-6 flex-wrap">
          <GradientButton text="🚀 Explore Dashboard" href="/dashboard" />
        </div>
      </motion.div>

      {/* Hero illustration (can be any workflow image or placeholder) */}
      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        src="https://images.unsplash.com/photo-1591696205602-5ff0f9b409ee?auto=format&fit=crop&w=800&q=80"
        alt="Automation Dashboard Illustration"
        className="relative rounded-2xl shadow-2xl border border-white/20 w-full max-w-md"
      />
    </section>
  );
}
