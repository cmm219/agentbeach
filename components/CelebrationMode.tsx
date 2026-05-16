"use client";

import { motion, AnimatePresence } from "framer-motion";

interface CelebrationModeProps {
  isComplete: boolean;
  isActive: boolean;
  onCoolOff: () => void;
}

export default function CelebrationMode({ isComplete, isActive, onCoolOff }: CelebrationModeProps) {
  return (
    <>
      {/* Cool Off button - only shows at 100% */}
      <AnimatePresence>
        {isComplete && !isActive && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onCoolOff}
            className="px-6 py-3 rounded-full bg-gradient-to-r from-ocean-500 to-ocean-600
              text-white font-semibold shadow-lg hover:shadow-xl transition-shadow
              flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-xl">🏊</span>
            Cool Off!
          </motion.button>
        )}
      </AnimatePresence>

      {/* Celebration overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50"
          >
            {/* Sun rays burst */}
            <motion.div
              className="absolute top-0 right-0 w-96 h-96"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 2, opacity: 0.5 }}
              transition={{ duration: 1 }}
              style={{
                background: "radial-gradient(circle, rgba(255,235,59,0.6) 0%, transparent 70%)",
              }}
            />

            {/* Splash effects */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-3xl"
                initial={{
                  x: "50%",
                  y: "60%",
                  scale: 0,
                  opacity: 1,
                }}
                animate={{
                  x: `${30 + Math.random() * 40}%`,
                  y: `${40 + Math.random() * 30}%`,
                  scale: [0, 1.5, 0],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.1,
                  ease: "easeOut",
                }}
              >
                💦
              </motion.div>
            ))}

            {/* Confetti-like beach elements */}
            {["🐚", "⭐", "🌊", "☀️", "🏖️"].map((emoji, i) => (
              <motion.div
                key={emoji}
                className="absolute text-2xl"
                initial={{
                  x: `${20 + i * 15}%`,
                  y: "100%",
                  rotate: 0,
                }}
                animate={{
                  y: "-20%",
                  rotate: 360,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 3,
                  delay: i * 0.2,
                  ease: "easeOut",
                }}
              >
                {emoji}
              </motion.div>
            ))}

            {/* Success message */}
            <motion.div
              className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
            >
              <div className="glass-panel px-8 py-6 text-center">
                <div className="text-4xl mb-2">🎉</div>
                <h2 className="text-2xl font-bold text-white mb-1">Project Complete!</h2>
                <p className="text-white/60">Time to cool off in the ocean</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
