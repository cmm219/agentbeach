"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Agent, Zone } from "@/lib/types";

interface AgentPanelProps {
  agent: Agent | null;
  zones: Zone[];
  onToggleActive: (agentId: string) => void;
  onAssignZone: (agentId: string, zoneId: string) => void;
  activeCount: number;
  maxActive: number;
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className="text-white/70">{label}</span>
        <span className="text-white/90 font-medium">{value}</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export default function AgentPanel({
  agent,
  zones,
  onToggleActive,
  onAssignZone,
  activeCount,
  maxActive,
}: AgentPanelProps) {
  const workZones = zones.filter((z) => z.tasks.length > 0);

  return (
    <div className="w-80 h-full glass-panel p-4 flex flex-col">
      <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <span className="text-xl">👤</span>
        Agent Info
      </h2>

      <AnimatePresence mode="wait">
        {agent ? (
          <motion.div
            key={agent.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col"
          >
            {/* Agent header */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl"
                style={{
                  backgroundColor: agent.color,
                  boxShadow: `0 4px 12px ${agent.color}60`,
                }}
              >
                {agent.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h3 className="text-white font-semibold text-lg">{agent.name}</h3>
                <p className="text-white/60 text-sm">{agent.role}</p>
              </div>
            </div>

            {/* Active toggle */}
            <div className="flex items-center justify-between mb-4 p-3 bg-white/5 rounded-lg">
              <div>
                <span className="text-white/80 text-sm">Status</span>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      agent.isActive
                        ? "bg-green-500/20 text-green-400"
                        : "bg-gray-500/20 text-gray-400"
                    }`}
                  >
                    {agent.isActive ? "ACTIVE" : "INACTIVE"}
                  </span>
                </div>
              </div>
              <button
                onClick={() => onToggleActive(agent.id)}
                disabled={!agent.isActive && activeCount >= maxActive}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  agent.isActive ? "bg-green-500" : "bg-gray-600"
                } ${!agent.isActive && activeCount >= maxActive ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <motion.div
                  className="absolute top-1 w-4 h-4 bg-white rounded-full shadow"
                  animate={{ left: agent.isActive ? "calc(100% - 20px)" : "4px" }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              </button>
            </div>

            {/* Stats */}
            <div className="mb-4">
              <h4 className="text-white/80 text-sm font-medium mb-3">Stats</h4>
              <div className="space-y-3">
                <StatBar label="Speed" value={agent.stats.speed} color="#38bdf8" />
                <StatBar label="Creativity" value={agent.stats.creativity} color="#f472b6" />
                <StatBar label="Precision" value={agent.stats.precision} color="#fbbf24" />
                <StatBar label="Intelligence" value={agent.stats.intelligence} color="#4ade80" />
              </div>
            </div>

            {/* Zone assignment */}
            <div className="mb-4">
              <h4 className="text-white/80 text-sm font-medium mb-2">Assign to Zone</h4>
              <div className="grid grid-cols-2 gap-2">
                {workZones.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => onAssignZone(agent.id, zone.id)}
                    className={`p-2 rounded-lg text-xs font-medium transition-all ${
                      agent.currentZone === zone.id
                        ? "bg-ocean-500 text-white"
                        : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                    }`}
                  >
                    <span className="mr-1">{zone.icon}</span>
                    {zone.name.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Action log */}
            <div className="flex-1 min-h-0">
              <h4 className="text-white/80 text-sm font-medium mb-2">Action Log</h4>
              <div
                className={`h-32 overflow-y-auto space-y-1 ${
                  !agent.isActive ? "opacity-50" : ""
                }`}
              >
                {agent.actionLog.map((entry) => (
                  <div
                    key={entry.id}
                    className="text-xs text-white/60 py-1 border-b border-white/5"
                  >
                    <span className="text-white/40">
                      {new Date(entry.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>{" "}
                    {entry.action}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-white/40 text-center">
              Click an agent to view details
            </p>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
