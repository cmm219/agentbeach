"use client";

import { motion } from "framer-motion";

interface SurfReportProps {
  progress: number;
  activeAgents: number;
  totalAgents: number;
}

export default function SurfReport({ progress, activeAgents, totalAgents }: SurfReportProps) {
  return (
    <div className="flex items-center gap-6">
      {/* Surf Report Sign */}
      <div className="relative">
        {/* Wooden sign background */}
        <div
          className="relative px-6 py-3 rounded-lg overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #8B4513 0%, #A0522D 50%, #8B4513 100%)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.1)",
            border: "3px solid #654321",
          }}
        >
          {/* Wood grain texture */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `repeating-linear-gradient(
                90deg,
                transparent,
                transparent 10px,
                rgba(0,0,0,0.1) 10px,
                rgba(0,0,0,0.1) 12px
              )`,
            }}
          />

          {/* Sign content */}
          <div className="relative z-10">
            <div className="text-xs font-bold text-amber-100 tracking-wider mb-1">
              🏄 SURF REPORT
            </div>

            {/* Progress bar container */}
            <div className="relative w-48 h-6 bg-amber-900/50 rounded overflow-hidden border border-amber-800">
              {/* Wave fill */}
              <motion.div
                className="absolute inset-y-0 left-0"
                style={{
                  background: "linear-gradient(to right, #0284c7, #0ea5e9, #38bdf8)",
                }}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />

              {/* Animated wave inside */}
              <motion.div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(90deg,
                    transparent 0%,
                    rgba(255,255,255,0.2) 25%,
                    transparent 50%
                  )`,
                  backgroundSize: "50% 100%",
                }}
                animate={{
                  backgroundPosition: ["0% 0%", "200% 0%"],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />

              {/* Percentage text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-bold text-sm drop-shadow-lg">
                  <span data-testid="surf-progress">{progress}%</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sign post (decorative) */}
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-4"
          style={{
            background: "linear-gradient(90deg, #654321, #8B4513, #654321)",
          }}
        />
      </div>

      {/* Active agents counter */}
      <div className="glass-panel px-4 py-2">
        <div className="text-xs text-white/60 mb-1">Active Agents</div>
        <div className="flex items-center gap-1">
          <span className="text-2xl font-bold text-ocean-400">{activeAgents}</span>
          <span className="text-white/40">/</span>
          <span className="text-lg text-white/60">{totalAgents}</span>
        </div>
      </div>
    </div>
  );
}
