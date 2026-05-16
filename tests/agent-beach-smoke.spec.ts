import { expect, test } from "@playwright/test";

test("Agent Beach loads and assigns an agent to a workflow zone", async ({ page }) => {
  await page.goto("http://localhost:3001");

  await expect(page.getByText("Surf Report")).toBeVisible();
  await expect(page.getByText("Active Agents")).toBeVisible();
  await expect(page.getByText("Sonnet").first()).toBeVisible();
  await expect(page.getByText("Strategy").first()).toBeVisible();
  await expect(page.getByText("Build").first()).toBeVisible();
  await expect(page.getByText("QA").first()).toBeVisible();
  await expect(page.getByText("Launch").first()).toBeVisible();
  await expect(page.getByTestId("mission-control")).toBeVisible();

  await page.getByTestId("agent-sonnet").hover();
  await expect(page.getByText("Assign to Zone:")).toBeVisible();
  await page.getByTestId("assign-zone-sonnet-strategy-hut").click();
  await page.getByPlaceholder("What should they work on?").fill("Plan the multi-agent handoff demo");
  await page.getByTestId("agent-sonnet").getByRole("button", { name: "Send" }).click();

  await page.getByTestId("agent-sonnet").hover();
  await expect(page.getByText("Current task:")).toBeVisible();
  await expect(page.getByText("Plan the multi-agent handoff demo", { exact: true }).first()).toBeVisible();

  await page.getByTestId("zone-strategy-hut").hover();
  await expect(page.getByTestId("task-progress-s1")).toContainText(/[1-9]\d*%/, { timeout: 3500 });
});

test("Agent Beach demo mode stages a recruiter-friendly orchestration view", async ({ page }) => {
  await page.goto("http://localhost:3001");

  await page.getByRole("button", { name: "Run Demo" }).click();

  await expect(page.getByText("Mission Control")).toBeVisible();
  await expect(page.getByText("Command Console")).toBeVisible();
  await expect(page.getByText("GPT: Routing work across Strategy, Build, QA, and Launch.")).toBeVisible();
  const missionControl = page.getByTestId("mission-control");
  await expect(missionControl.getByText("Architecture brief", { exact: true })).toBeVisible();
  await expect(missionControl.getByText("Implementation packet", { exact: true })).toBeVisible();
  await expect(missionControl.getByText("Challenge report", { exact: true })).toBeVisible();
  await expect(missionControl.getByText("Release checklist", { exact: true })).toBeVisible();
  await expect(missionControl.getByTestId("handoff-sonnet")).toContainText("Strategy");
  await expect(missionControl.getByTestId("handoff-sonnet")).toContainText("Map the orchestration story");
  await expect(missionControl.getByTestId("handoff-gpt4o")).toContainText("Build");
  await expect(missionControl.getByTestId("handoff-gpt4o")).toContainText("Build the visible workflow surface");
  await expect(missionControl.getByTestId("handoff-grok")).toContainText("QA");
  await expect(missionControl.getByTestId("handoff-grok")).toContainText("Challenge assumptions");
  await expect(missionControl.getByTestId("handoff-deepseek")).toContainText("Launch");
  await expect(missionControl.getByTestId("handoff-deepseek")).toContainText("Prepare release checklist");
  await expect(page.getByTestId("surf-progress")).toContainText(/[1-9]\d*%/, { timeout: 3500 });
});

test("Agent Beach can send the four active platform agents to separate work zones", async ({ page }) => {
  await page.goto("http://localhost:3001");

  const assignments = [
    ["sonnet", "strategy-hut", "Map the orchestration story"],
    ["gpt4o", "build-hut", "Build the handoff demo"],
    ["grok", "qa-sandcastle", "Challenge the edge cases"],
    ["deepseek", "launch-pier", "Prepare the release checklist"],
  ] as const;

  for (const [agentId, zoneId, task] of assignments) {
    await page.getByTestId(`agent-${agentId}`).hover();
    await page.getByTestId(`assign-zone-${agentId}-${zoneId}`).click();
    await page.getByPlaceholder("What should they work on?").fill(task);
    await page.getByTestId(`agent-${agentId}`).getByRole("button", { name: "Send" }).click();
  }

  await expect(page.getByTestId("surf-progress")).toContainText(/[1-9]\d*%/, { timeout: 5500 });

  const zoneProgressChecks = [
    ["strategy-hut", "s1"],
    ["build-hut", "b1"],
    ["qa-sandcastle", "q1"],
    ["launch-pier", "l1"],
  ] as const;

  for (const [zoneId, taskId] of zoneProgressChecks) {
    await page.getByTestId(`zone-${zoneId}`).hover();
    await expect(page.getByTestId(`task-progress-${taskId}`)).toContainText(/[1-9]\d*%/);
  }

  for (const [agentId, , task] of assignments) {
    await page.getByTestId(`agent-${agentId}`).hover();
    await expect(page.getByText(task, { exact: true }).first()).toBeVisible();
  }
});
