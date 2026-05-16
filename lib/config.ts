// Agent Beach Configuration
export const MAX_ACTIVE_AGENTS = 4; // Four-platform demo: Anthropic, OpenAI, xAI, DeepSeek
export const TOTAL_AGENTS = 7;
export const DEFAULT_ACTIVE_AGENT = "sonnet";

// Animation speeds (in ms)
export const AGENT_WALK_DURATION = 1500;
export const WAVE_CYCLE_DURATION = 3000;
export const FOOTPRINT_FADE_DURATION = 2000;

// Project types
export type ProjectType = "surfboard" | "volleyball" | "rocket" | "dolphin";

export const PROJECT_TYPES = {
  surfboard: { icon: "🏄", name: "App", description: "Building applications" },
  volleyball: { icon: "🏐", name: "Sports Bots", description: "Sports automation projects" },
  rocket: { icon: "🚀", name: "Launch/Ship", description: "Deployment & shipping mode" },
  dolphin: { icon: "🐬", name: "Planning", description: "Architecture, decision making, deep thinking" },
} as const;
