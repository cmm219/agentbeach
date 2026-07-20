# AGENTS.md - Agent Beach

This repo is a sanitized public-safe version of a working local tool for multi-agent coordination. Treat public-facing copy as portfolio material, not generic product marketing.

## Public Positioning Frame

When writing README, docs, release notes, repo descriptions, or public profile copy for this project, use this frame:

- Agent Beach came from a practical workflow problem: manually acting as the middleman between multiple agents became the bottleneck.
- GPT was the most practical coordination layer available to the builder at the time for routing between agents and holding the coordination thread.
- The project is a working local version of the missing workspace: roles, assignments, handoffs, assigned tasks, command/response flow, progress, artifacts, and review state in one place.
- The dates matter as provenance:
  - Around mid-2024: original working local version, named Agent Beach.
  - May 16, 2026: public-safe presentation pass represented in this repository, with Mission Control, screenshots, and Playwright QA.
- A later domain-specific offshoot was separate from the original project. Do not use that offshoot's name or dates as the origin of Agent Beach.
- The tone should be confident but not grandiose. Do not imply that this project invented agent workflows or that nobody else was working on similar ideas.
- Prefer: "working local version," "sanitized public-safe version," and "practical coordination problem."
- Avoid: "first," "pioneered," "before anyone else," "revolutionary," "autonomous magic," or claims that the public-safe version includes private provider credentials or production data.

## Product Boundary

- This public-safe version does not include private work history, credentials, provider integrations, or production data.
- The original local tool was used as a working coordination interface.
- Any public copy should distinguish the original daily-use tool from this sanitized public-safe version.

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
