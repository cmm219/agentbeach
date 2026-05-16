# Agent Beach

Agent Beach is a local visual prototype for multi-agent orchestration.

It shows specialized agents from different model/provider families working across Strategy, Build, QA, Launch, and context zones. The beach theme is playful, but the workflow idea is serious: agent work should have visible roles, assignments, handoffs, progress, artifacts, and human-readable state.

This is currently a local demo. It does not call AI provider APIs, send data, or require credentials.

## Screenshot

![Agent Beach Mission Control](docs/assets/agent-beach-v2-desktop.png)

## What It Demonstrates

- Multi-platform agent roles: Anthropic, OpenAI, xAI, and DeepSeek-style agents.
- A Mission Control panel that makes the orchestration story obvious.
- A one-click demo flow that assigns agents to work zones.
- Handoff timeline from strategy to build to QA to launch.
- Simulated progress and artifact cards.
- Browser-tested interaction flows.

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

- Add persisted local sessions.
- Add a mission timeline with artifact details.
- Add scenario presets for PRD review, PR QA, design review, and release prep.
- Add optional provider adapters behind explicit local config.
