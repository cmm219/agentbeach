// Agent Beach Types

export interface AgentStats {
  speed: number; // 0-100
  creativity: number; // 0-100
  precision: number; // 0-100
  intelligence: number; // 0-100
}

export interface Agent {
  id: string;
  name: string;
  model: string;
  role: string;
  color: string;
  stats: AgentStats;
  isActive: boolean;
  currentZone: string | null;
  currentInstructions: string | null;
  position: { x: number; y: number };
  actionLog: ActionLogEntry[];
}

export interface ActionLogEntry {
  id: string;
  timestamp: Date;
  action: string;
  zone?: string;
  details?: string;
}

export interface Task {
  id: string;
  name: string;
  progress: number; // 0-100
  completed: boolean;
}

export interface Zone {
  id: string;
  name: string;
  icon: string;
  description: string;
  position: { x: number; y: number };
  tasks: Task[];
}

export interface FootprintTrail {
  id: string;
  agentId: string;
  position: { x: number; y: number };
  timestamp: number;
}

export interface AppState {
  agents: Agent[];
  zones: Zone[];
  selectedAgentId: string | null;
  selectedTaskId: string | null;
  projectProgress: number;
  projectType: "surfboard" | "volleyball" | "rocket" | "dolphin";
  isPaused: boolean;
  showSettings: boolean;
  footprints: FootprintTrail[];
  celebrationMode: boolean;
}
