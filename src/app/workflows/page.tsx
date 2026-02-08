"use client";
import { motion } from "framer-motion";
import { Activity, Clock, AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";

const workflows = [
  { name: "Email Automation", status: "Active", icon: <CheckCircle2 size={18} />, color: "text-emerald-400", glow: "group-hover:shadow-emerald-500/20" },
  { name: "Data Backup AI", status: "Pending", icon: <Clock size={18} />, color: "text-amber-400", glow: "group-hover:shadow-amber-500/20" },
  { name: "Report Generation", status: "Active", icon: <CheckCircle2 size={18} />, color: "text-emerald-400", glow: "group-hover:shadow-emerald-500/20" },
  { name: "Social Media Scheduling", status: "Error", icon: <AlertCircle size={18} />, color: "text-red-400", glow: "group-hover:shadow-red-500/20" },
];

export default function WorkflowsPage() {
  return (
    <div className="min-h-screen px-8 py-12">
      <div className="max-w-6xl mx-auto">
        {/* Animated Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-black tracking-tighter text-white mb-2">
            System <span className="bg-clip-text text-transparent bg-linear-to-r from-cyan-400 to-blue-500">Workflows</span>
          </h1>
          <p className="text-slate/20 font-mono text-sm tracking-widest uppercase">Live Process Monitoring</p>
        </motion.div>

        {/* Dynamic Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {workflows.map((wf, idx) => (
            <motion.div
              key={wf.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative p-px rounded-3xl overflow-hidden bg-linear-to-br from-purple-400 to-transparent transition-all duration-500 ${wf.glow} hover:shadow-2xl`}
            >
              {/* Inner Content Glassmorphism */}
              <div className="relative h-full p-6 rounded-[23px] bg-[#0f1115]/50 backdrop-blur-2xl border border-white/5 group-hover:bg-white/5 transition-colors">
                
                <div className="flex justify-between items-start">
                  <div className="space-y-4">
                    {/* Status Badge */}
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 ${wf.color} text-[10px] font-bold tracking-widest uppercase`}>
                      <span className="relative flex h-2 w-2">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75`}></span>
                        <span className={`relative inline-flex rounded-full h-2 w-2 bg-current`}></span>
                      </span>
                      {wf.status}
                    </div>

                    <h2 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {wf.name}
                    </h2>
                  </div>

                  <div className="p-3 rounded-2xl bg-white/5 group-hover:bg-cyan-500/10 transition-all text-white/20 group-hover:text-cyan-400">
                    <Activity size={24} />
                  </div>
                </div>

                {/* Progress Bar Decoration */}
                <div className="mt-8 flex items-center justify-between">
                  <div className="h-1 w-2/3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: wf.status === "Active" ? "100%" : wf.status === "Pending" ? "45%" : "10%" }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full bg-linear-to-r from-transparent via-current to-white/20 ${wf.color}`}
                    />
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-white/40 hover:text-white transition-colors">
                    DETAILS <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}