# Agent Beach

Agent Beach is an early local prototype for coordinating multiple AI agents visually.

The point was simple: manually acting as the middleman between agents gets old fast. If different agents are doing planning, building, QA, launch prep, and context gathering, the work needs somewhere to live besides a pile of chat windows. Agent Beach was my attempt to make that coordination visible: roles, assignments, handoffs, progress, artifacts, and review state on one screen.

At the time, GPT was the most practical model I had for routing between agents and holding the coordination thread. Agent Beach came from that workflow: use GPT as the coordinator, route specialized agents into roles, then make the state of that work visible instead of keeping it scattered across conversations.

Plenty of people were circling the same problem from different angles. This was my local sketch of an answer, not a claim on the idea.

This is a demo, not a production orchestrator. It does not call AI provider APIs, send data, or require credentials.

## Timeline

- **January 22, 2026** - original local prototype built as a visual agent coordination sandbox.
- **May 16, 2026** - cleaned up as a public demo with Mission Control, provider mix, handoff timeline, artifact cards, screenshots, and Playwright QA.

The January build was the working prototype; the May pass made it presentable.

## Screenshot

![Agent Beach Mission Control](docs/assets/agent-beach-v2-desktop.png)

## What It Shows

- Agents from different model/provider families represented in one workspace.
- Strategy, Build, QA, Launch, Lounge, and context zones.
- A Mission Control panel that shows what is active and where work is going.
- A one-click demo flow that assigns four agents to a launch-style workflow.
- A handoff timeline from planning to build to QA to launch.
- Simulated progress and artifact cards.
- Browser-tested interaction flows.

## Why It Exists

Human coordination was becoming the bottleneck. When multiple assistants are useful for different parts of the work, the missing layer is:

- who is responsible for what,
- what each agent is currently doing,
- what has been produced,
- what needs review,
- and what should happen next.

GPT was useful as the coordinator, but the coordination itself still needed a workspace. Agent Beach is a visual sketch of that workspace.


## Current Status

This is still a local prototype:

- no provider API calls,
- no real task execution,
- no credentials,
- fictional/demo state only.

The useful part is the interface idea: make agent coordination inspectable instead of hidden in transcripts.

## Run Locally

```powershell
npm install
npm run dev -- --port 3001
```

Open:

```text
http://localhost:3001
```

## QA

```powershell
npm run lint
npm run build
npm run test:e2e
```

## Public Boundary

This repository is safe as a demo because it uses fictional local state only.

Do not add:

- API keys or provider credentials,
- private project data,
- production logs,
- private screenshots,
- customer/user data,
- local machine-specific secrets.

## Roadmap

- Persist local sessions.
- Add a richer mission timeline with artifact details.
- Add scenario presets for PRD review, PR QA, design review, and release prep.
- Add optional provider adapters behind explicit local config.
- Keep human review and explicit approval gates visible in the UI.
