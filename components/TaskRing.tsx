"use client";

import { motion } from "framer-motion";
import { Task } from "@/lib/types";

interface TaskRingProps {
  task: Task;
  onClick: () => void;
}

export default function TaskRing({ task, onClick }: TaskRingProps) {
  const circumference = 2 * Math.PI * 14; // radius = 14
  const strokeDashoffset = circumference - (task.progress / 100) * circumference;

  return (
    <motion.div
      className="flex items-center gap-2 cursor-pointer group"
      onClick={onClick}
      whileHover={{ x: 4 }}
    >
      {/* Progress ring */}
      <div className="relative w-8 h-8 flex-shrink-0">
        {task.completed ? (
          // Seashell icon for completed
          <motion.div
            className="w-full h-full flex items-center justify-center text-lg"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            🐚
          </motion.div>
        ) : (
          // Progress ring (buoy style)
          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
            {/* Background ring */}
            <circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="4"
            />
            {/* Progress ring with gradient */}
            <motion.circle
              cx="18"
              cy="18"
              r="14"
              fill="none"
              stroke="url(#waterGradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
            {/* Water gradient definition */}
            <defs>
              <linearGradient id="waterGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#7dd3fc" />
              </linearGradient>
            </defs>
          </svg>
        )}

        {/* Water fill animation inside ring */}
        {!task.completed && task.progress > 0 && (
          <motion.div
            className="absolute inset-1 rounded-full overflow-hidden"
            style={{
              background: `linear-gradient(to top, #0ea5e9 ${task.progress}%, transparent ${task.progress}%)`,
            }}
            animate={{
              backgroundPosition: ["0% 0%", "0% 10%", "0% 0%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </div>

      {/* Task name */}
      <span
        className={`text-sm transition-colors ${
          task.completed
            ? "text-white/50 line-through"
            : "text-white/80 group-hover:text-white"
        }`}
      >
        {task.name}
      </span>

      {/* Progress percentage */}
      {!task.completed && task.progress > 0 && (
        <span className="text-xs text-ocean-300 ml-auto" data-testid={`task-progress-${task.id}`}>
          {task.progress}%
        </span>
      )}
    </motion.div>
  );
}
