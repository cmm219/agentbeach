"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import OceanWaves from "@/components/OceanWaves";
import Agent from "@/components/Agent";
import Zone from "@/components/Zone";
import SurfReport from "@/components/SurfReport";
import SettingsUmbrella from "@/components/SettingsUmbrella";
import CelebrationMode from "@/components/CelebrationMode";
import MissionControl from "@/components/MissionControl";
import { initialAgents } from "@/lib/agents";
import { initialZones } from "@/lib/zones";
import { Agent as AgentType, Zone as ZoneType, FootprintTrail } from "@/lib/types";
import { MAX_ACTIVE_AGENTS, ProjectType, PROJECT_TYPES } from "@/lib/config";
import { generateId } from "@/lib/utils";

export default function Home() {
  const [agents, setAgents] = useState<AgentType[]>(initialAgents);
  const [zones, setZones] = useState<ZoneType[]>(initialZones);
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [projectType, setProjectType] = useState<ProjectType>("surfboard");
  const [maxActive, setMaxActive] = useState(MAX_ACTIVE_AGENTS);
  const [showSettings, setShowSettings] = useState(false);
  const [footprints, setFootprints] = useState<FootprintTrail[]>([]);
  const [celebrationActive, setCelebrationActive] = useState(false);

  // Calculate project progress (average of all task progress)
  const projectProgress = Math.round(
    zones
      .flatMap((z) => z.tasks)
      .reduce((sum, task) => sum + task.progress, 0) /
      Math.max(zones.flatMap((z) => z.tasks).length, 1)
  );

  const activeCount = agents.filter((a) => a.isActive).length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      const assignedActiveAgents = agents.filter((agent) => agent.isActive && agent.currentZone);
      if (assignedActiveAgents.length === 0) return;

      const activeByZone = assignedActiveAgents.reduce<Record<string, number>>((counts, agent) => {
        if (!agent.currentZone) return counts;
        counts[agent.currentZone] = (counts[agent.currentZone] || 0) + 1;
        return counts;
      }, {});

      setZones((prevZones) => {
        let changed = false;

        const nextZones = prevZones.map((zone) => {
          const activeWorkers = activeByZone[zone.id] || 0;
          if (!activeWorkers || zone.tasks.length === 0) return zone;

          let advancedTask = false;
          let zoneChanged = false;
          const tasks = zone.tasks.map((task) => {
            if (advancedTask || task.completed) return task;

            const progress = Math.min(100, task.progress + Math.max(5, activeWorkers * 7));
            if (progress === task.progress) return task;

            advancedTask = true;
            zoneChanged = true;
            changed = true;
            return {
              ...task,
              progress,
              completed: progress >= 100,
            };
          });

          return zoneChanged ? { ...zone, tasks } : zone;
        });

        return changed ? nextZones : prevZones;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [agents]);

  const handleAgentClick = useCallback((agentId: string) => {
    setSelectedAgentId((prev) => (prev === agentId ? null : agentId));
  }, []);

  const handleToggleActive = useCallback(
    (agentId: string) => {
      setAgents((prev) =>
        prev.map((agent) => {
          if (agent.id !== agentId) return agent;

          const newIsActive = !agent.isActive;
          const currentActiveCount = prev.filter((a) => a.isActive).length;

          // Don't allow activating if at max
          if (newIsActive && currentActiveCount >= maxActive) return agent;

          return {
            ...agent,
            isActive: newIsActive,
            actionLog: [
              {
                id: generateId(),
                timestamp: new Date(),
                action: newIsActive ? "Activated" : "Deactivated",
              },
              ...agent.actionLog,
            ],
          };
        })
      );
    },
    [maxActive]
  );

  const handleAssignZone = useCallback((agentId: string, zoneId: string, instructions: string) => {
    const zone = zones.find((z) => z.id === zoneId);
    if (!zone) return;

    setAgents((prev) =>
      prev.map((agent) => {
        if (agent.id !== agentId) return agent;

        // Add footprint at old position
        setFootprints((fp) => [
          ...fp,
          {
            id: generateId(),
            agentId: agent.id,
            position: { ...agent.position },
            timestamp: Date.now(),
          },
        ]);

        // Remove old footprints after 2 seconds
        setTimeout(() => {
          setFootprints((fp) => fp.filter((f) => Date.now() - f.timestamp < 2000));
        }, 2100);

        return {
          ...agent,
          currentZone: zoneId,
          currentInstructions: instructions || null,
          position: {
            x: Math.max(1, zone.position.x - 4 + Math.random() * 2),
            y: Math.max(3, zone.position.y - 7 + Math.random() * 2),
          },
          actionLog: [
            {
              id: generateId(),
              timestamp: new Date(),
              action: instructions ? `Assigned to ${zone.name}: "${instructions}"` : `Moved to ${zone.name}`,
              zone: zoneId,
              details: instructions || undefined,
            },
            ...agent.actionLog,
          ],
        };
      })
    );
  }, [zones]);

  const assignAgentToZone = useCallback((agent: AgentType, zone: ZoneType, instructions: string) => ({
    ...agent,
    currentZone: zone.id,
    currentInstructions: instructions,
    position: {
      x: Math.max(1, zone.position.x - 4),
      y: Math.max(3, zone.position.y - 6),
    },
    actionLog: [
      {
        id: generateId(),
        timestamp: new Date(),
        action: `Assigned to ${zone.name}: "${instructions}"`,
        zone: zone.id,
        details: instructions,
      },
      ...agent.actionLog,
    ],
  }), []);

  const handleRunDemo = useCallback(() => {
    const assignments: Record<string, { zoneId: string; instructions: string }> = {
      sonnet: {
        zoneId: "strategy-hut",
        instructions: "Map the orchestration story and human approval gates",
      },
      gpt4o: {
        zoneId: "build-hut",
        instructions: "Build the visible workflow surface and demo artifacts",
      },
      grok: {
        zoneId: "qa-sandcastle",
        instructions: "Challenge assumptions and pressure-test edge cases",
      },
      deepseek: {
        zoneId: "launch-pier",
        instructions: "Prepare release checklist and verification proof",
      },
    };

    setZones(initialZones);
    setFootprints([]);
    setAgents((prev) =>
      prev.map((agent) => {
        const assignment = assignments[agent.id];
        if (!assignment) {
          return {
            ...agent,
            isActive: false,
            currentZone: null,
            currentInstructions: null,
          };
        }

        const zone = initialZones.find((candidate) => candidate.id === assignment.zoneId);
        if (!zone) return agent;

        return assignAgentToZone(
          {
            ...agent,
            isActive: true,
            currentZone: null,
            currentInstructions: null,
          },
          zone,
          assignment.instructions
        );
      })
    );
  }, [assignAgentToZone]);

  const handleTaskClick = useCallback((taskId: string) => {
    // For now, just log - in v2 this would open task detail panel
    console.log("Task clicked:", taskId);
  }, []);

  const handleCoolOff = useCallback(() => {
    setCelebrationActive(true);

    // Move all agents to ocean
    setAgents((prev) =>
      prev.map((agent) => ({
        ...agent,
        currentZone: null,
        currentInstructions: null,
        position: {
          x: 60 + Math.random() * 25,
          y: 55 + Math.random() * 15,
        },
        actionLog: [
          {
            id: generateId(),
            timestamp: new Date(),
            action: "Jumped in the ocean! 🏊",
          },
          ...agent.actionLog,
        ],
      }))
    );

    // End celebration after 4 seconds
    setTimeout(() => {
      setCelebrationActive(false);
    }, 4000);
  }, []);

  return (
    <div className="h-screen w-screen overflow-auto bg-sky-400">
    <main className="relative h-screen w-full min-w-[1100px] overflow-hidden">
      {/* Beach background */}
      <OceanWaves />

      {/* Top bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        {/* Project type indicator */}
        <div className="glass-panel px-4 py-2 flex items-center gap-2">
          <span className="text-2xl">{PROJECT_TYPES[projectType].icon}</span>
          <div>
            <div className="text-white font-semibold">{PROJECT_TYPES[projectType].name}</div>
            <div className="text-white/50 text-xs">{PROJECT_TYPES[projectType].description}</div>
          </div>
        </div>

        {/* Surf Report + Active Agents */}
        <SurfReport
          progress={projectProgress}
          activeAgents={activeCount}
          totalAgents={agents.length}
        />

        {/* Settings umbrella */}
        <SettingsUmbrella
          isOpen={showSettings}
          onToggle={() => setShowSettings((s) => !s)}
          projectType={projectType}
          onProjectTypeChange={setProjectType}
          maxActiveAgents={maxActive}
          onMaxActiveChange={setMaxActive}
        />
      </div>

      <MissionControl
        agents={agents}
        zones={zones}
        progress={projectProgress}
        onRunDemo={handleRunDemo}
      />

      {/* Main content area */}
      <div className="absolute inset-0 pt-24 pb-4">
        {/* Zones */}
        {zones.map((zone) => (
          <Zone key={zone.id} zone={zone} onTaskClick={handleTaskClick} />
        ))}

        {/* Footprints */}
        <AnimatePresence>
          {footprints.map((fp) => (
            <motion.div
              key={fp.id}
              className="absolute w-3 h-3 rounded-full bg-sand-400/40 footprint"
              style={{ left: `${fp.position.x}%`, bottom: `${fp.position.y}%` }}
              initial={{ opacity: 0.6, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            />
          ))}
        </AnimatePresence>

        {/* Agents */}
        {agents.map((agent) => (
          <Agent
            key={agent.id}
            agent={agent}
            isSelected={selectedAgentId === agent.id}
            onClick={() => handleAgentClick(agent.id)}
            zones={zones}
            onToggleActive={handleToggleActive}
            onAssignZone={handleAssignZone}
            activeCount={activeCount}
            maxActive={maxActive}
          />
        ))}
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-4">
        <CelebrationMode
          isComplete={projectProgress === 100}
          isActive={celebrationActive}
          onCoolOff={handleCoolOff}
        />
      </div>

      {/* Click outside to close settings */}
      {showSettings && (
        <div
          className="absolute inset-0 z-10"
          onClick={() => setShowSettings(false)}
        />
      )}
    </main>
    </div>
  );
}
