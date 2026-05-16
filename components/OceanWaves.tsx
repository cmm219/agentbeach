"use client";

import { motion } from "framer-motion";

export default function OceanWaves() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Sky - top 20% */}
      <div
        className="absolute top-0 left-0 right-0 h-[20%]"
        style={{
          background: "linear-gradient(to bottom, #1e90ff 0%, #87CEEB 50%, #b0e0e6 100%)",
        }}
      />

      {/* Sun */}
      <motion.div
        className="absolute w-24 h-24 rounded-full"
        style={{
          top: "2%",
          right: "10%",
          background: "radial-gradient(circle, #fff9c4 0%, #ffeb3b 50%, #ffc107 100%)",
          boxShadow: "0 0 80px 30px rgba(255, 235, 59, 0.5)",
        }}
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Clouds */}
      <motion.div
        className="absolute text-6xl opacity-80"
        style={{ top: "4%", left: "15%" }}
        animate={{ x: [0, 15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      >
        ☁️
      </motion.div>
      <motion.div
        className="absolute text-5xl opacity-60"
        style={{ top: "6%", left: "50%" }}
        animate={{ x: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      >
        ☁️
      </motion.div>

      {/* Ocean - 15% (from 20% to 35%) */}
      <div className="absolute left-0 right-0 top-[20%] h-[15%]">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, #0369a1 0%, #0284c7 40%, #0ea5e9 70%, #38bdf8 100%)",
          }}
        />

        {/* Wave lines */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-[200%] h-2"
            style={{
              top: `${30 + i * 25}%`,
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.2) 25%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0.2) 75%, transparent 100%)`,
            }}
            animate={{ x: [0, i % 2 === 0 ? -60 : 60, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}

        {/* Surfer in water */}
        <motion.div
          className="absolute text-4xl"
          style={{ bottom: "20%", left: "30%" }}
          animate={{ x: [0, 20, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          🏄
        </motion.div>
      </div>

      {/* Shoreline foam */}
      <div className="absolute top-[34%] left-0 right-0 h-3">
        <motion.div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(255,255,255,0.9) 0%, rgba(200,230,255,0.5) 50%, transparent 100%)",
          }}
          animate={{ scaleY: [1, 1.3, 1], y: [0, -2, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Wet sand - 5% */}
      <div
        className="absolute top-[35%] left-0 right-0 h-[5%]"
        style={{
          background: "linear-gradient(to bottom, #c4a060 0%, #d4b070 100%)",
        }}
      />

      {/* Main beach sand - rest (60%) */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[60%]"
        style={{
          background: "linear-gradient(to bottom, #e8d4a8 0%, #f0deb8 30%, #f5e6c8 60%, #f8ecd0 100%)",
        }}
      />

      {/* Sand texture */}
      <div
        className="absolute bottom-0 left-0 right-0 h-[60%] opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle, #a08060 1px, transparent 1px)`,
          backgroundSize: "15px 15px",
        }}
      />

      {/* Beach decorations */}

      {/* Palm trees */}
      <div className="absolute bottom-[50%] left-[2%] text-7xl" style={{ transform: "scaleX(-1)" }}>
        🌴
      </div>
      <div className="absolute bottom-[52%] right-[2%] text-6xl">
        🌴
      </div>

      {/* Beach umbrella */}
      <div className="absolute bottom-[35%] left-[8%] text-5xl">
        ⛱️
      </div>

      {/* Seashells scattered on beach */}
      <div className="absolute bottom-[15%] left-[20%] text-2xl opacity-70">🐚</div>
      <div className="absolute bottom-[10%] left-[40%] text-xl opacity-60">🐚</div>
      <div className="absolute bottom-[12%] right-[25%] text-2xl opacity-70">🐚</div>
      <div className="absolute bottom-[8%] right-[45%] text-xl opacity-60">🐚</div>

      {/* Starfish */}
      <div className="absolute bottom-[18%] left-[60%] text-3xl opacity-80">⭐</div>
      <div className="absolute bottom-[6%] left-[30%] text-2xl opacity-70">⭐</div>

      {/* Beach towels */}
      <div className="absolute bottom-[25%] right-[15%] w-16 h-8 bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 rounded-sm opacity-80 rotate-6" />
      <div className="absolute bottom-[20%] left-[70%] w-16 h-8 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-sm opacity-80 -rotate-3" />

      {/* Seagull */}
      <motion.div
        className="absolute text-2xl"
        style={{ top: "12%", left: "25%" }}
        animate={{ x: [0, 100, 200], y: [0, -10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      >
        🐦
      </motion.div>
    </div>
  );
}
