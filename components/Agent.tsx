"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Agent as AgentType, Zone } from "@/lib/types";

interface AgentProps {
  agent: AgentType;
  isSelected: boolean;
  onClick: () => void;
  zones: Zone[];
  onToggleActive: (agentId: string) => void;
  onAssignZone: (agentId: string, zoneId: string, instructions: string) => void;
  activeCount: number;
  maxActive: number;
}

export default function Agent({ agent, isSelected, onClick, zones, onToggleActive, onAssignZone, activeCount, maxActive }: AgentProps) {
  // Random walking position when not assigned to a zone
  const [wanderPos, setWanderPos] = useState({ x: agent.position.x, y: agent.position.y });
  const [isHovered, setIsHovered] = useState(false);
  const [pendingZoneId, setPendingZoneId] = useState<string | null>(null);
  const [instructions, setInstructions] = useState("");
  const homePosition = useRef(agent.position);
  const instructionsInputRef = useRef<HTMLTextAreaElement>(null);

  const workZones = zones?.filter((z) => z.tasks.length > 0) || [];
  const pendingZone = pendingZoneId ? zones.find((z) => z.id === pendingZoneId) : null;

  // Update position when agent is assigned to a zone
  useEffect(() => {
    setWanderPos(agent.position);
    homePosition.current = agent.position;
  }, [agent.position]);


  return (
    <motion.div
      className="absolute cursor-pointer z-10"
      data-testid={`agent-${agent.id}`}
      aria-label={`${agent.name} agent`}
      initial={false}
      animate={{
        left: `${wanderPos.x}%`,
        bottom: `${wanderPos.y}%`,
        scale: isSelected ? 1.1 : 1,
      }}
      transition={{
        left: { duration: 2, ease: "easeInOut" },
        bottom: { duration: 2, ease: "easeInOut" },
        scale: { duration: 0.2 },
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Agent person */}
      <div className="relative flex flex-col items-center">
        {/* Selection glow */}
        {isSelected && (
          <motion.div
            className="absolute -inset-4 rounded-full"
            style={{
              background: `radial-gradient(circle, ${agent.color}50 0%, transparent 70%)`,
              boxShadow: `0 0 40px ${agent.color}60`,
            }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          />
        )}

        {/* Head */}
        <motion.div
          className="relative w-10 h-10 rounded-full border-2 border-white shadow-lg z-10"
          style={{
            backgroundColor: "#FFDAB9",
            boxShadow: `0 2px 8px rgba(0,0,0,0.2)`,
          }}
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Hair/hat colored by agent */}
          <div
            className="absolute -top-1 left-1 right-1 h-4 rounded-t-full"
            style={{ backgroundColor: agent.color }}
          />

          {/* Eyes - blink occasionally */}
          <motion.div
            className="absolute top-4 left-2 w-2 h-2 bg-gray-800 rounded-full"
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
          />
          <motion.div
            className="absolute top-4 right-2 w-2 h-2 bg-gray-800 rounded-full"
            animate={{ scaleY: [1, 0.1, 1] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
          />

          {/* Smile */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-4 h-2 border-b-2 border-gray-700 rounded-b-full" />

          {/* Sunglasses for active agents */}
          {agent.isActive && (
            <div className="absolute top-3.5 left-1/2 -translate-x-1/2 flex gap-0.5">
              <div className="w-3 h-2 bg-gray-900 rounded-sm border border-gray-700" />
              <div className="w-3 h-2 bg-gray-900 rounded-sm border border-gray-700" />
            </div>
          )}
        </motion.div>

        {/* Body (beach shirt) */}
        <motion.div
          className="w-12 h-10 -mt-2 rounded-t-xl rounded-b-lg shadow-lg relative overflow-hidden"
          style={{
            backgroundColor: agent.color,
            boxShadow: `0 4px 15px ${agent.color}50`,
          }}
          animate={{}}
          transition={{ duration: 0.4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Hawaiian shirt pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1 left-1 text-xs">🌺</div>
            <div className="absolute bottom-1 right-1 text-xs">🌴</div>
          </div>
          {/* Initial */}
          <div className="flex items-center justify-center h-full text-white font-bold text-lg drop-shadow-md">
            {agent.name.charAt(0)}
          </div>
        </motion.div>

        {/* Shorts */}
        <div className="w-10 h-3 -mt-1 bg-amber-100 rounded-b-md shadow-sm" />

        {/* Legs - walking animation */}
        <motion.div className="flex gap-2 -mt-0.5">
          <motion.div
            className="w-3 h-5 bg-amber-200 rounded-b-lg shadow-sm origin-top"
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="w-3 h-5 bg-amber-200 rounded-b-lg shadow-sm origin-top"
            animate={{ rotate: [2, -2, 2] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Flip flops */}
        <div className="flex gap-3 -mt-0.5">
          <div className="w-4 h-1.5 bg-blue-400 rounded-full" />
          <div className="w-4 h-1.5 bg-blue-400 rounded-full" />
        </div>

        {/* Shadow */}
        <motion.div
          className="absolute -bottom-2 w-10 h-2 bg-black/20 rounded-full blur-sm"
          animate={{}}
          transition={{ duration: 0.3 }}
        />

        {/* Inactive overlay */}
        {!agent.isActive && (
          <div className="absolute inset-0 bg-gray-900/30 rounded-xl" />
        )}

        {/* Status indicator */}
        {!isSelected && (
          <motion.div
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-lg"
            animate={{ y: [0, -3, 0], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
{agent.isActive ? "💭" : "😴"}
          </motion.div>
        )}
      </div>

      {/* Name badge */}
      <div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap shadow-lg"
        style={{
          backgroundColor: agent.color,
          color: "white",
          border: `2px solid white`,
          textShadow: "0 1px 2px rgba(0,0,0,0.3)",
        }}
      >
        {agent.name}
      </div>

      {/* Hover info panel */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 z-50 w-48"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="p-3 rounded-xl"
              style={{
                background: "rgba(0,0,0,0.85)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {/* Agent header */}
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: agent.color }}
                >
                  {agent.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-sm truncate">{agent.name}</h3>
                </div>
                <button
                  onClick={() => onToggleActive(agent.id)}
                  disabled={!agent.isActive && activeCount >= maxActive}
                  className={`px-2 py-0.5 rounded-full text-xs font-medium transition-colors ${
                    agent.isActive
                      ? "bg-green-500/30 text-green-400 hover:bg-green-500/40"
                      : "bg-gray-500/30 text-gray-400 hover:bg-gray-500/40"
                  } ${!agent.isActive && activeCount >= maxActive ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  {agent.isActive ? "ON" : "OFF"}
                </button>
              </div>

              {/* Stats - compact 2x2 grid */}
              <div className="grid grid-cols-2 gap-1 mb-2 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-sky-400"></div>
                  <span className="text-white/60">Spd</span>
                  <span className="text-white/90 ml-auto">{agent.stats.speed}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-pink-400"></div>
                  <span className="text-white/60">Cre</span>
                  <span className="text-white/90 ml-auto">{agent.stats.creativity}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                  <span className="text-white/60">Pre</span>
                  <span className="text-white/90 ml-auto">{agent.stats.precision}</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                  <span className="text-white/60">Int</span>
                  <span className="text-white/90 ml-auto">{agent.stats.intelligence}</span>
                </div>
              </div>

              {/* Zone assignment */}
              <div className="mb-2">
                {pendingZone ? (
                  // Instructions input mode
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white/80 text-xs font-medium">
                        {pendingZone.icon} Send to {pendingZone.name}
                      </span>
                      <button
                        onClick={() => {
                          setPendingZoneId(null);
                          setInstructions("");
                        }}
                        className="text-white/50 hover:text-white/80 text-xs"
                      >
                        ✕
                      </button>
                    </div>
                    <textarea
                      ref={instructionsInputRef}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="What should they work on?"
                      className="w-full p-2 rounded bg-white/10 text-white text-xs placeholder-white/40 resize-none focus:outline-none focus:ring-1 focus:ring-ocean-500"
                      rows={2}
                      autoFocus
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setPendingZoneId(null);
                          setInstructions("");
                        }}
                        className="flex-1 p-1.5 rounded text-xs font-medium bg-white/10 text-white/70 hover:bg-white/20"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => {
                          onAssignZone(agent.id, pendingZoneId!, instructions);
                          setPendingZoneId(null);
                          setInstructions("");
                        }}
                        className="flex-1 p-1.5 rounded text-xs font-medium bg-ocean-500 text-white hover:bg-ocean-600"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                ) : (
                  // Zone selection mode
                  <>
                    <span className="text-white/60 text-xs">Assign to Zone:</span>
                    <div className="grid grid-cols-2 gap-1 mt-1">
                      {workZones.map((zone) => (
                        <button
                          key={zone.id}
                          data-testid={`assign-zone-${agent.id}-${zone.id}`}
                          onClick={() => setPendingZoneId(zone.id)}
                          className={`p-1.5 rounded text-xs font-medium transition-all ${
                            agent.currentZone === zone.id
                              ? "bg-ocean-500 text-white"
                              : "bg-white/10 text-white/70 hover:bg-white/20"
                          }`}
                        >
                          {zone.icon} {zone.name}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Current instructions */}
              {agent.currentInstructions && !pendingZone && (
                <div className="mb-2 p-2 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-white/50 text-xs block mb-1">Current task:</span>
                  <p className="text-white/90 text-xs">{agent.currentInstructions}</p>
                </div>
              )}

              {/* Recent action */}
              {agent.actionLog[0] && (
                <div className="text-xs text-white/50 pt-2 border-t border-white/10">
                  Last: {agent.actionLog[0].action}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
