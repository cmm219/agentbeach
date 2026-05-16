"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PROJECT_TYPES, ProjectType } from "@/lib/config";

interface SettingsUmbrellaProps {
  isOpen: boolean;
  onToggle: () => void;
  projectType: ProjectType;
  onProjectTypeChange: (type: ProjectType) => void;
  maxActiveAgents: number;
  onMaxActiveChange: (value: number) => void;
}

export default function SettingsUmbrella({
  isOpen,
  onToggle,
  projectType,
  onProjectTypeChange,
  maxActiveAgents,
  onMaxActiveChange,
}: SettingsUmbrellaProps) {
  return (
    <div className="relative">
      {/* Umbrella button */}
      <motion.button
        onClick={onToggle}
        className="text-4xl cursor-pointer"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        animate={{ rotate: isOpen ? 15 : 0 }}
      >
        ⛱️
      </motion.button>

      {/* Settings panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute top-full right-0 mt-2 glass-panel p-4 min-w-[280px] z-50"
          >
            <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
              <span>⚙️</span> Settings
            </h3>

            {/* Project Type */}
            <div className="mb-4">
              <label className="text-white/70 text-sm block mb-2">Project Type</label>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(PROJECT_TYPES) as ProjectType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => onProjectTypeChange(type)}
                    className={`p-2 rounded-lg text-left transition-all ${
                      projectType === type
                        ? "bg-ocean-500 text-white"
                        : "bg-white/10 text-white/70 hover:bg-white/20"
                    }`}
                  >
                    <span className="text-lg mr-1">{PROJECT_TYPES[type].icon}</span>
                    <span className="text-xs">{PROJECT_TYPES[type].name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Max Active Agents */}
            <div className="mb-4">
              <label className="text-white/70 text-sm block mb-2">
                Max Active Agents: {maxActiveAgents}
              </label>
              <input
                type="range"
                min={1}
                max={7}
                value={maxActiveAgents}
                onChange={(e) => onMaxActiveChange(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none
                  [&::-webkit-slider-thumb]:w-4
                  [&::-webkit-slider-thumb]:h-4
                  [&::-webkit-slider-thumb]:rounded-full
                  [&::-webkit-slider-thumb]:bg-ocean-400
                  [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <div className="flex justify-between text-xs text-white/40 mt-1">
                <span>1</span>
                <span>7</span>
              </div>
            </div>

            {/* API Keys placeholder */}
            <div className="pt-3 border-t border-white/10">
              <p className="text-white/40 text-xs">
                API key configuration coming in v2
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
