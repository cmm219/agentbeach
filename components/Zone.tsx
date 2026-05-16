"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zone as ZoneType } from "@/lib/types";
import TaskRing from "./TaskRing";

interface ZoneProps {
  zone: ZoneType;
  onTaskClick: (taskId: string) => void;
}

// Render actual beach structures instead of emojis
function ZoneStructure({ zoneId, isHovered }: { zoneId: string; isHovered: boolean }) {
  switch (zoneId) {
    case "tiki-bar":
      return (
        <div className="relative w-48 h-40">
          {/* Large thatched roof with overhangs */}
          <div
            className="absolute -top-2 -left-4 -right-4 h-16"
            style={{
              background: "linear-gradient(135deg, #8B4513 0%, #A0522D 25%, #654321 50%, #A0522D 75%, #8B4513 100%)",
              borderRadius: "50% 50% 0 0",
              boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
            }}
          >
            {/* Thatch texture - straw hanging */}
            <div className="absolute bottom-0 left-0 right-0 h-4 flex justify-around">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-full"
                  style={{
                    background: "linear-gradient(to bottom, #8B4513, #D2691E)",
                    transform: `rotate(${((i * 7) % 11) - 5}deg)`,
                  }}
                />
              ))}
            </div>
            {/* Thatch layers */}
            <div className="absolute top-2 left-2 right-2 h-3 rounded-t-full bg-gradient-to-b from-amber-800 to-transparent opacity-60" />
            <div className="absolute top-5 left-4 right-4 h-2 rounded-t-full bg-gradient-to-b from-amber-700 to-transparent opacity-50" />
          </div>

          {/* Roof support beam */}
          <div className="absolute top-12 left-0 right-0 h-2 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 rounded" />

          {/* Bamboo frame posts */}
          <div className="absolute left-2 top-10 w-4 h-28 rounded-full" style={{ background: "linear-gradient(90deg, #9ACD32 0%, #6B8E23 50%, #556B2F 100%)" }}>
            {/* Bamboo joints */}
            <div className="absolute top-4 left-0 right-0 h-1 bg-green-900/40" />
            <div className="absolute top-12 left-0 right-0 h-1 bg-green-900/40" />
            <div className="absolute top-20 left-0 right-0 h-1 bg-green-900/40" />
          </div>
          <div className="absolute right-2 top-10 w-4 h-28 rounded-full" style={{ background: "linear-gradient(90deg, #556B2F 0%, #6B8E23 50%, #9ACD32 100%)" }}>
            <div className="absolute top-4 left-0 right-0 h-1 bg-green-900/40" />
            <div className="absolute top-12 left-0 right-0 h-1 bg-green-900/40" />
            <div className="absolute top-20 left-0 right-0 h-1 bg-green-900/40" />
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-10 w-4 h-28 rounded-full" style={{ background: "linear-gradient(90deg, #9ACD32 0%, #6B8E23 50%, #9ACD32 100%)" }}>
            <div className="absolute top-4 left-0 right-0 h-1 bg-green-900/40" />
            <div className="absolute top-12 left-0 right-0 h-1 bg-green-900/40" />
            <div className="absolute top-20 left-0 right-0 h-1 bg-green-900/40" />
          </div>

          {/* Bar counter */}
          <div
            className="absolute bottom-0 left-4 right-4 h-14 rounded-lg"
            style={{
              background: "linear-gradient(to bottom, #DEB887 0%, #CD853F 40%, #8B4513 100%)",
              border: "3px solid #654321",
              boxShadow: isHovered ? "0 0 30px rgba(255,200,100,0.5)" : "0 6px 20px rgba(0,0,0,0.4)",
            }}
          >
            {/* Bamboo trim on counter */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-700 rounded-t-lg" />
            {/* Wood grain texture */}
            <div className="absolute top-4 left-2 right-2 h-0.5 bg-amber-900/20" />
            <div className="absolute top-7 left-2 right-2 h-0.5 bg-amber-900/20" />

            {/* Drinks and items on bar */}
            <div className="absolute top-4 left-3 text-lg">🍹</div>
            <div className="absolute top-4 left-10 text-lg">🥥</div>
            <div className="absolute top-4 right-10 text-lg">🍺</div>
            <div className="absolute top-4 right-3 text-lg">🧉</div>
          </div>

          {/* Tiki masks on posts */}
          <div className="absolute left-0 top-16 text-xl">🗿</div>
          <div className="absolute right-0 top-16 text-xl transform scale-x-[-1]">🗿</div>

          {/* String lights */}
          <div className="absolute top-14 left-6 right-6 h-1">
            <svg className="w-full h-8" viewBox="0 0 100 20">
              <path d="M0,5 Q25,15 50,5 Q75,15 100,5" fill="none" stroke="#333" strokeWidth="0.5" />
              {[10, 30, 50, 70, 90].map((x, i) => (
                <circle key={i} cx={x} cy={i % 2 ? 12 : 8} r="2" fill={["#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff", "#ff6b6b"][i]} />
              ))}
            </svg>
          </div>

          {/* Surfboard decoration */}
          <div className="absolute -left-6 top-20 w-4 h-16 rounded-full bg-gradient-to-b from-yellow-400 via-orange-400 to-red-400 rotate-12 shadow-lg" />
        </div>
      );

    case "qa-sandcastle":
      return (
        <div className="relative w-24 h-20">
          {/* Main tower */}
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-0 w-10 h-14 rounded-t-full"
            style={{
              background: "linear-gradient(to bottom, #F5DEB3 0%, #DEB887 50%, #D2B48C 100%)",
              boxShadow: isHovered ? "0 0 20px rgba(255,220,150,0.5)" : "0 2px 8px rgba(0,0,0,0.2)",
            }}
          >
            {/* Windows */}
            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2 h-3 bg-amber-900/30 rounded-t" />
            <div className="absolute top-8 left-2 w-1.5 h-2 bg-amber-900/30" />
            <div className="absolute top-8 right-2 w-1.5 h-2 bg-amber-900/30" />
          </div>
          {/* Side towers */}
          <div
            className="absolute left-0 bottom-0 w-6 h-10 rounded-t-full"
            style={{ background: "linear-gradient(to bottom, #F5DEB3 0%, #DEB887 100%)" }}
          />
          <div
            className="absolute right-0 bottom-0 w-6 h-10 rounded-t-full"
            style={{ background: "linear-gradient(to bottom, #F5DEB3 0%, #DEB887 100%)" }}
          />
          {/* Flags */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-2 text-sm">🚩</div>
          {/* Shell decorations */}
          <div className="absolute bottom-1 left-8 text-xs">🐚</div>
        </div>
      );

    case "launch-pier":
      return (
        <div className="relative w-32 h-16">
          {/* Pier deck */}
          <div
            className="absolute bottom-4 left-0 right-0 h-6 rounded"
            style={{
              background: "linear-gradient(to bottom, #8B7355 0%, #6B4423 100%)",
              boxShadow: isHovered ? "0 0 20px rgba(200,150,100,0.4)" : "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            {/* Planks */}
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute top-0 bottom-0 w-0.5 bg-amber-900/30"
                style={{ left: `${10 + i * 12}%` }}
              />
            ))}
          </div>
          {/* Support posts */}
          <div className="absolute left-3 bottom-0 w-2 h-10 bg-gradient-to-b from-amber-700 to-amber-900 rounded" />
          <div className="absolute right-3 bottom-0 w-2 h-10 bg-gradient-to-b from-amber-700 to-amber-900 rounded" />
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-2 h-8 bg-gradient-to-b from-amber-700 to-amber-900 rounded" />
          {/* Rope railing */}
          <div className="absolute top-1 left-3 right-3 h-1 bg-amber-200 rounded-full opacity-60" />
          {/* Rocket on pier */}
          <div className="absolute top-1 right-4 text-lg">🚀</div>
        </div>
      );

    case "beach-chairs":
      return (
        <div className="relative w-28 h-16">
          {/* Chair 1 */}
          <div className="absolute left-0 bottom-0">
            <div
              className="w-10 h-8 rounded-t-lg -rotate-12"
              style={{
                background: "linear-gradient(135deg, #FF6B6B 0%, #FF8E8E 50%, #FF6B6B 100%)",
                boxShadow: isHovered ? "0 0 15px rgba(255,100,100,0.4)" : "0 2px 6px rgba(0,0,0,0.2)",
              }}
            />
            <div className="absolute -bottom-1 left-1 w-8 h-3 bg-gradient-to-r from-amber-700 to-amber-600 rounded -rotate-12" />
          </div>
          {/* Chair 2 */}
          <div className="absolute right-0 bottom-0">
            <div
              className="w-10 h-8 rounded-t-lg rotate-6"
              style={{
                background: "linear-gradient(135deg, #4ECDC4 0%, #6EE7E7 50%, #4ECDC4 100%)",
                boxShadow: isHovered ? "0 0 15px rgba(78,205,196,0.4)" : "0 2px 6px rgba(0,0,0,0.2)",
              }}
            />
            <div className="absolute -bottom-1 left-1 w-8 h-3 bg-gradient-to-r from-amber-600 to-amber-700 rounded rotate-6" />
          </div>
          {/* Small table between */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-6 h-6 rounded-full bg-gradient-to-b from-amber-600 to-amber-800" />
          {/* Drink on table */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-4 text-xs">🧉</div>
        </div>
      );

    case "strategy-hut":
      return (
        <div className="relative w-24 h-24">
          {/* Thatched roof (pointed) */}
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0"
            style={{
              borderLeft: "50px solid transparent",
              borderRight: "50px solid transparent",
              borderBottom: "35px solid #8B4513",
            }}
          />
          {/* Roof overhang */}
          <div
            className="absolute top-7 left-0 right-0 h-3"
            style={{ background: "linear-gradient(to bottom, #A0522D 0%, #8B4513 100%)" }}
          />
          {/* Hut body */}
          <div
            className="absolute bottom-0 left-2 right-2 h-12 rounded-b-lg"
            style={{
              background: "linear-gradient(to bottom, #DEB887 0%, #D2B48C 50%, #C4A76C 100%)",
              border: "2px solid #8B4513",
              boxShadow: isHovered ? "0 0 20px rgba(255,200,100,0.4)" : "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            {/* Door */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-6 bg-amber-900 rounded-t" />
            {/* Window */}
            <div className="absolute top-2 left-2 w-3 h-3 bg-sky-200/50 border border-amber-800" />
            <div className="absolute top-2 right-2 w-3 h-3 bg-sky-200/50 border border-amber-800" />
          </div>
          {/* Map icon */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 text-sm">🗺️</div>
        </div>
      );

    case "build-hut":
      return (
        <div className="relative w-24 h-20">
          {/* Workbench */}
          <div
            className="absolute bottom-0 left-0 right-0 h-8 rounded"
            style={{
              background: "linear-gradient(to bottom, #A0522D 0%, #8B4513 100%)",
              boxShadow: isHovered ? "0 0 20px rgba(200,150,100,0.4)" : "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            {/* Table top */}
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-b from-amber-600 to-amber-700 rounded-t" />
          </div>
          {/* Tool rack behind */}
          <div
            className="absolute top-0 left-2 right-2 h-10 rounded-t"
            style={{
              background: "linear-gradient(to bottom, #DEB887 0%, #D2B48C 100%)",
              border: "2px solid #8B4513",
            }}
          >
            {/* Tools hanging */}
            <div className="absolute top-1 left-2 text-sm">🔨</div>
            <div className="absolute top-1 left-1/2 -translate-x-1/2 text-sm">🔧</div>
            <div className="absolute top-1 right-2 text-sm">⚙️</div>
          </div>
          {/* Legs */}
          <div className="absolute left-2 bottom-0 w-2 h-4 bg-amber-900" />
          <div className="absolute right-2 bottom-0 w-2 h-4 bg-amber-900" />
        </div>
      );

    default:
      return (
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg border-2 border-white/30"
          style={{
            background: "rgba(255,255,255,0.2)",
            backdropFilter: "blur(8px)",
            boxShadow: isHovered ? "0 0 30px rgba(255,255,255,0.4)" : "0 4px 15px rgba(0,0,0,0.2)",
          }}
        >
          {/* Fallback emoji */}
          🏝️
        </div>
      );
  }
}

export default function Zone({ zone, onTaskClick }: ZoneProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Calculate zone completion
  const completedTasks = zone.tasks.filter(t => t.completed).length;
  const totalTasks = zone.tasks.length;
  const hasProgress = totalTasks > 0;

  return (
    <motion.div
      className="absolute"
      data-testid={`zone-${zone.id}`}
      style={{
        left: `${zone.position.x}%`,
        bottom: `${zone.position.y}%`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Zone structure */}
      <motion.div
        className="relative cursor-pointer"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        <ZoneStructure zoneId={zone.id} isHovered={isHovered} />

        {/* Progress indicator (small dots under structure) */}
        {hasProgress && (
          <div className="flex justify-center gap-1 mt-2">
            {zone.tasks.map((task) => (
              <div
                key={task.id}
                className={`w-2.5 h-2.5 rounded-full border border-white/50 ${
                  task.completed
                    ? "bg-green-400"
                    : task.progress > 0
                    ? "bg-yellow-400"
                    : "bg-white/30"
                }`}
              />
            ))}
          </div>
        )}

        {/* Zone name label */}
        <div className="text-center mt-1">
          <span className="text-sm font-semibold text-white drop-shadow-lg bg-black/40 px-3 py-1 rounded-full">
            {zone.name}
          </span>
        </div>
      </motion.div>

      {/* Expanded panel on hover */}
      <AnimatePresence>
        {isHovered && zone.tasks.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50"
          >
            <div
              className="p-3 rounded-xl min-w-[200px]"
              style={{
                background: "rgba(0,0,0,0.9)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/20">
                <span className="text-lg">{zone.icon}</span>
                <span className="text-white font-medium">{zone.name}</span>
                {hasProgress && (
                  <span className="text-xs text-white/60 ml-auto">
                    {completedTasks}/{totalTasks}
                  </span>
                )}
              </div>

              {/* Task list */}
              <div className="space-y-2">
                {zone.tasks.map((task) => (
                  <TaskRing
                    key={task.id}
                    task={task}
                    onClick={() => onTaskClick(task.id)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
