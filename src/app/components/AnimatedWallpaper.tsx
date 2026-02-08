"use client";
import { motion } from "framer-motion";

export default function AnimatedWallpaper() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        animate={{ x: ["0%", "50%", "0%"], y: ["0%", "-30%", "0%"] }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute w-150 h-150 bg-linear-to-r from-cyan-400 via-purple-500 to-pink-400 rounded-full opacity-40 blur-3xl -top-25 -left-25"
      />
      <motion.div
        animate={{ x: ["0%", "-40%", "0%"], y: ["0%", "20%", "0%"] }}
        transition={{ duration: 25, repeat: Infinity }}
        className="absolute w-125 h-125 bg-linear-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-full opacity-30 blur-3xl -bottom-25 -right-25"
      />
    </div>
  );
}
