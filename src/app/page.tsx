"use client";
import { motion } from "framer-motion";
import GradientButton from "./components/GradientButton";

export default function Home() {
  return (
    <div className="relative min-h-screen px-6 md:px-12 py-24 flex flex-col md:flex-row items-center gap-10">
      {/* Hero Text */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-pink-400 to-yellow-300">
         Omni <br/>  automate<br/> 
        </h1>
         <h2 className="text-3xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 via-pink-400 to-yellow-300">
         <br/> Agentic Automation
        </h2>
        <p className="mt-6 text-white/90 text-lg">
          Integrate multiple AI services, orchestrate tasks, and gain actionable insights in real-time.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <GradientButton text="🚀 Explore Dashboard" href="/dashboard" />
          <GradientButton text="📊 View Insights" href="/insights" />
        </div>
      </motion.div>

      {/* Hero Illustration */}
     

      <motion.img
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        src="/automiz-dash-1.jpg"
         alt="Automation dashboard illustration"
          className="flex-1 rounded-3xl shadow-2xl border border-white/20 w-full max-w-md"
           />

         </div>
  );
}
