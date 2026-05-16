"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Agent, Zone } from "@/lib/types";

interface MissionControlProps {
  agents: Agent[];
  zones: Zone[];
  progress: number;
  onRunDemo: () => void;
}

const demoArtifacts = [
  { zone: "Strategy", title: "Architecture brief", detail: "scope, handoffs, risk map" },
  { zone: "Build", title: "Implementation packet", detail: "components, API touchpoints" },
  { zone: "QA", title: "Challenge report", detail: "edge cases, smoke paths" },
  { zone: "Launch", title: "Release checklist", detail: "build, staging, go-live gate" },
];

const providerByAgent: Record<string, string> = {
  sonnet: "Anthropic",
  opus: "Anthropic",
  haiku: "Anthropic",
  gpt4: "OpenAI",
  gpt4o: "OpenAI",
  grok: "xAI",
  deepseek: "DeepSeek",
};

function providerCounts(agents: Agent[]) {
  return agents.reduce<Record<string, number>>((counts, agent) => {
    const provider = providerByAgent[agent.id] || "Other";
    counts[provider] = (counts[provider] || 0) + 1;
    return counts;
  }, {});
}

function currentZoneName(agent: Agent, zones: Zone[]) {
  return zones.find((zone) => zone.id === agent.currentZone)?.name || "Pool";
}

export default function MissionControl({ agents, zones, progress, onRunDemo }: MissionControlProps) {
  const activeAgents = agents.filter((agent) => agent.isActive);
  const assignedAgents = activeAgents.filter((agent) => agent.currentZone);
  const counts = providerCounts(agents);
  const [command, setCommand] = useState("Ship the multi-agent launch demo with review gates visible.");
  const [responses, setResponses] = useState([
    "GPT: Routing work across Strategy, Build, QA, and Launch.",
    "Sonnet: Strategy brief ready for review.",
    "GPT-4o: Implementation packet staged.",
    "Grok: Edge cases queued for QA pressure test.",
  ]);

  function sendCommand() {
    const trimmed = command.trim();
    if (!trimmed) return;

    setResponses((current) => [
      `You: ${trimmed}`,
      "GPT: Updating assignments and asking each agent for a scoped response.",
      ...current.slice(0, 4),
    ]);
    setCommand("");
  }

  return (
    <motion.aside
      className="absolute right-4 top-20 z-30 w-[320px] rounded-lg border border-white/20 p-3 text-white shadow-2xl backdrop-blur-md"
      style={{ background: "rgba(15, 23, 42, 0.94)" }}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
      data-testid="mission-control"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
            Mission Control
          </div>
          <h1 className="mt-1 text-lg font-bold leading-tight">
            Multi-agent launch demo
          </h1>
        </div>
        <button
          type="button"
          onClick={onRunDemo}
          className="rounded-md bg-sky-500 px-3 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-sky-400"
        >
          Run Demo
        </button>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-md bg-white/10 p-1.5">
          <div className="text-xl font-bold text-sky-300">{activeAgents.length}</div>
          <div className="text-[11px] text-white/55">active</div>
        </div>
        <div className="rounded-md bg-white/10 p-1.5">
          <div className="text-xl font-bold text-emerald-300">{assignedAgents.length}</div>
          <div className="text-[11px] text-white/55">assigned</div>
        </div>
        <div className="rounded-md bg-white/10 p-1.5">
          <div className="text-xl font-bold text-amber-200">{progress}%</div>
          <div className="text-[11px] text-white/55">shipped</div>
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
          Provider Mix
        </div>
        <div className="grid grid-cols-4 gap-1">
          {Object.entries(counts).map(([provider, count]) => (
            <div key={provider} className="rounded bg-white/10 px-2 py-1">
              <div className="text-[11px] font-semibold">{provider}</div>
              <div className="text-xs text-sky-200">{count} agents</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
          Handoff Timeline
        </div>
        <div className="space-y-2">
          {activeAgents.slice(0, 4).map((agent) => (
            <div key={agent.id} className="rounded-md bg-white/10 px-2 py-1" data-testid={`handoff-${agent.id}`}>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: agent.color }} />
                <span className="w-16 text-xs font-bold">{agent.name}</span>
                <span className="text-xs text-white/45">{"->"}</span>
                <span className="truncate text-xs text-white/75">{currentZoneName(agent, zones)}</span>
              </div>
              {agent.currentInstructions && (
                <div className="mt-1 truncate pl-5 text-[11px] text-white/55">
                  {agent.currentInstructions}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
          Command Console
        </div>
        <div className="rounded-md border border-white/10 bg-black/25 p-2">
          <textarea
            value={command}
            onChange={(event) => setCommand(event.target.value)}
            className="h-12 w-full resize-none rounded bg-white/10 p-2 text-xs text-white placeholder:text-white/35 focus:outline-none focus:ring-1 focus:ring-sky-400"
            placeholder="Tell the agents what to do..."
            aria-label="Agent command"
          />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={sendCommand}
              className="rounded bg-sky-500 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-sky-400"
            >
              Send
            </button>
          </div>
          <div className="mt-2 max-h-20 space-y-1 overflow-hidden text-[11px] leading-snug text-white/72">
            {responses.map((response, index) => (
              <div key={`${response}-${index}`} className="rounded bg-white/6 px-2 py-1">
                {response}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
          Artifacts
        </div>
        <div className="grid grid-cols-2 gap-2">
          {demoArtifacts.map((artifact) => (
            <div key={artifact.zone} className="rounded-md border border-white/10 bg-white/10 p-1.5">
              <div className="text-xs font-bold text-white">{artifact.title}</div>
              <div className="mt-1 text-[11px] text-white/50">{artifact.zone}</div>
              <div className="mt-1 text-[11px] leading-snug text-white/70">{artifact.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.aside>
  );
}
