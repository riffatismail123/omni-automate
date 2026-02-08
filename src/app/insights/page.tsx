"use client";
import { motion } from "framer-motion";
import { Activity, Cpu, Box, BarChart3, ArrowRight } from "lucide-react";

const insights = [
  {
    text: "Optimize AI agent allocation for better efficiency.",
    icon: <Cpu size={20} />,
    color: "from-cyan-400 to-blue-500",
  },
  {
    text: "Predict task bottlenecks before they occur.",
    icon: <Activity size={20} />,
    color: "from-purple-400 to-pink-500",
  },
  {
    text: "Visualize task completion trends over time.",
    icon: <BarChart3 size={20} />,
    color: "from-amber-400 to-orange-500",
  },
  {
    text: "Detect error-prone workflows and suggest fixes.",
    icon: <Box size={20} />,
    color: "from-emerald-400 to-teal-500",
  },
];

export default function InsightsPage() {
  return (
    <div className="min-h-screen px-8 py-12 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-extrabold mb-3 tracking-tight bg-clip-text text-transparent bg-linear-to-r from-cyan-600 via-white to-pink-300">
            AI Insights
          </h1>
          <div className="h-1 w-20 bg-linear-to-r from-cyan-400 to-pink-400 rounded-full" />
        </motion.div>

        {/* Dynamic List */}
        <div className="grid gap-4">
          {insights.map((insight, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ 
                duration: 0.5, 
                delay: idx * 0.1,
                ease: [0.23, 1, 0.32, 1] // Custom ease-out
              }}
              whileHover={{ x: 12 }}
              className="group relative"
            >
              {/* Animated Glow Border */}
              <div className="absolute -inset-0.5 bg-linear-to-r from-white/20 to-transparent rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition duration-500" />
              
              <div className="relative flex items-center justify-between p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all duration-300">
                <div className="flex items-center gap-6">
                  {/* Icon with Dynamic Gradient Background */}
                  <div className={`flex items-center justify-center h-12 w-12 rounded-xl bg-linear-to-br ${insight.color} text-black shadow-lg`}>
                    {insight.icon}
                  </div>
                  
                  <p className="text-lg font-medium text-purple-700 group-hover:text-pink-500 transition-colors">
                    {insight.text}
                  </p>
                </div>

                {/* Hover Action Icon */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1, x: 5 }}
                  className="hidden md:flex text-cyan-500"
                >
                  <ArrowRight size={20} />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}