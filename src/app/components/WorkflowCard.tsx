"use client";
import { motion } from "framer-motion";

interface CardProps {
  title: string;
  value: string;
  color: string;
}

export default function WorkflowCard({ title, value, color }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`p-6 rounded-2xl bg-white/30 border border-purple-500 backdrop-blur-xl hover:scale-105 transition-transform`}
    >
      <div className={`w-12 h-12 rounded-xl mb-4 flex items-center justify-center ${color}`}></div>
      <h2 className="text-lg text-purple-500">{title}</h2>
      <p className="text-2xl font-extrabold">{value}</p>
    </motion.div>
  );
}
