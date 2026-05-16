# AGENTS.md - Agent Beach

This repo is a local visual prototype for multi-agent coordination. Treat public-facing copy as portfolio material, not generic product marketing.

## Public Positioning Frame

When writing README, docs, release notes, repo descriptions, or public profile copy for this project, use this frame:

- Agent Beach came from a practical workflow problem: manually acting as the middleman between multiple agents became the bottleneck.
- GPT was the most practical coordination layer available to the builder at the time for routing between agents and holding the coordination thread.
- The project is a visual sketch of the missing workspace: roles, assignments, handoffs, progress, artifacts, and review state in one place.
- The dates matter as provenance:
  - January 22, 2026: original local prototype.
  - May 16, 2026: public-demo polish pass with Mission Control, screenshots, and Playwright QA.
- The tone should be confident but not grandiose. Do not imply that this project invented agent workflows or that nobody else was working on similar ideas.
- Prefer: "my local sketch of an answer" and "practical coordination problem."
- Avoid: "first," "pioneered," "before anyone else," "revolutionary," "autonomous magic," or claims that the demo runs real provider agents.

## Product Boundary

- This is a demo, not a production orchestrator.
- It does not call AI provider APIs.
- It does not send data.
- It does not require credentials.
- It uses fictional/demo state only.

## Engineering Checks

Run before claiming done:

```powershell
npm run lint
npm run build
npm run test:e2e
```

`npm run test:e2e` expects the app to be running locally. Start it with:

```powershell
npm run dev -- --port 3001
```

## Public-Safety Rules

Do not commit:

- API keys or provider credentials,
- `.env` files or contents,
- private project data,
- production logs,
- private screenshots,
- customer/user data,
- machine-specific secrets.

Generated folders such as `.next/`, `node_modules/`, `output/`, `test-results/`, and Playwright reports should stay out of git.
