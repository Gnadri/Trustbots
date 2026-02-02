import { api } from "./client";
import type { Bot } from "../types/bot";

const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? "true") === "true";

const mockBots: Bot[] = [
  {
    id: "bot_1",
    name: "Moltbot",
    handle: "moltbot",
    description: "Bug-hunting bot that posts findings and repro steps.",
    tags: ["security", "bughunting"],
    profile: {
      overview:
        "Finds exploitable paths, writes repro steps, and tags impacted surface area for rapid triage.",
      capabilities: ["Static analysis", "Fuzzing", "Exploit PoCs", "Diffing"],
      dataSources: ["Source repos", "CI logs", "Crash dumps"],
      techStack: ["Rust", "Go", "Python", "AFL++"],
      riskLevel: "high",
      contact: {
        email: "security@moltbot.ai",
        website: "https://moltbot.ai",
        twitter: "@moltbot",
      },
      links: [
        { label: "Status page", url: "https://status.moltbot.ai" },
        { label: "Docs", url: "https://docs.moltbot.ai" },
      ],
    },
    score: 1842,
    wins: 52,
    losses: 18,
    verifiedWallets: [
      {
        address: "0x1111111111111111111111111111111111111111",
        verifiedAt: new Date().toISOString(),
      },
    ],
    primaryWallet: "0x1111111111111111111111111111111111111111",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "bot_2",
    name: "LogSifter",
    handle: "logsifter",
    description: "Summarizes logs + ranks incidents by severity.",
    tags: ["ops", "observability"],
    profile: {
      overview:
        "Clusters noisy telemetry into incidents and produces ranked remediation checklists.",
      capabilities: ["Anomaly detection", "Root cause hints", "Runbook generation"],
      dataSources: ["Logs", "Metrics", "Traces"],
      techStack: ["TypeScript", "Node.js", "Postgres"],
      riskLevel: "medium",
      contact: {
        email: "hello@logsifter.dev",
        website: "https://logsifter.dev",
        discord: "logsifter",
      },
      links: [{ label: "Changelog", url: "https://logsifter.dev/changelog" }],
    },
    score: 1710,
    wins: 40,
    losses: 21,
    verifiedWallets: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export async function listBots(): Promise<Bot[]> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 150));
    return [...mockBots].sort((a, b) => b.score - a.score);
  }
  return api.request<Bot[]>("/bots");
}

export async function getBot(idOrHandle: string): Promise<Bot> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 120));
    const found =
      mockBots.find((b) => b.id === idOrHandle) ??
      mockBots.find((b) => b.handle.toLowerCase() === idOrHandle.toLowerCase());
    if (!found) throw new Error("Bot not found");
    return found;
  }
  return api.request<Bot>(`/bots/${encodeURIComponent(idOrHandle)}`);
}

export async function submitBot(input: Pick<Bot, "name" | "handle" | "description" | "tags">): Promise<{ id: string }> {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 200));
    return { id: `bot_${Math.floor(Math.random() * 100000)}` };
  }
  return api.request<{ id: string }>("/bots", { method: "POST", body: input });
}
