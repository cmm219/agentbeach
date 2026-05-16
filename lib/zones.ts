import { Zone } from "./types";

// Positions are now percentages from left and bottom
export const initialZones: Zone[] = [
  {
    id: "strategy-hut",
    name: "Strategy",
    icon: "🏠",
    description: "Planning, architecture decisions",
    position: { x: 5, y: 12 }, // 5% from left, 12% from bottom
    tasks: [
      { id: "s1", name: "Define architecture", progress: 0, completed: false },
      { id: "s2", name: "Write user stories", progress: 0, completed: false },
      { id: "s3", name: "API design", progress: 0, completed: false },
      { id: "s4", name: "Tech stack decision", progress: 0, completed: false },
    ],
  },
  {
    id: "build-hut",
    name: "Build",
    icon: "🔨",
    description: "Writing code, implementation",
    position: { x: 15, y: 12 },
    tasks: [
      { id: "b1", name: "Setup project scaffold", progress: 0, completed: false },
      { id: "b2", name: "Implement core features", progress: 0, completed: false },
      { id: "b3", name: "Build components", progress: 0, completed: false },
      { id: "b4", name: "Connect API endpoints", progress: 0, completed: false },
      { id: "b5", name: "Style & polish", progress: 0, completed: false },
    ],
  },
  {
    id: "qa-sandcastle",
    name: "QA",
    icon: "🏰",
    description: "Testing, bug fixes",
    position: { x: 25, y: 12 },
    tasks: [
      { id: "q1", name: "Write unit tests", progress: 0, completed: false },
      { id: "q2", name: "Integration testing", progress: 0, completed: false },
      { id: "q3", name: "Bug fixes", progress: 0, completed: false },
      { id: "q4", name: "Performance check", progress: 0, completed: false },
    ],
  },
  {
    id: "launch-pier",
    name: "Launch",
    icon: "🚀",
    description: "Deployment, release tasks",
    position: { x: 35, y: 12 },
    tasks: [
      { id: "l1", name: "Build production bundle", progress: 0, completed: false },
      { id: "l2", name: "Deploy to staging", progress: 0, completed: false },
      { id: "l3", name: "Final QA pass", progress: 0, completed: false },
      { id: "l4", name: "Go live", progress: 0, completed: false },
    ],
  },
  {
    id: "beach-chairs",
    name: "Lounge",
    icon: "🏖️",
    description: "Agent conversations",
    position: { x: 45, y: 12 },
    tasks: [],
  },
  {
    id: "tiki-bar",
    name: "Tiki Bar",
    icon: "🍹",
    description: "Fetch context/documentation",
    position: { x: 70, y: 50 }, // Near the water on the right
    tasks: [],
  },
];
