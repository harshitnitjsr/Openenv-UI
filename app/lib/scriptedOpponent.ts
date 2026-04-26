/**
 * Lightweight scripted opponent using only what each side sees in
 * `public_state` / `telemetry` (POSG partial observability).
 */

import type { ObservationPacket } from "./openEnvSession";
import { hostsFromObservation } from "./hostHints";

function pick<T>(xs: T[]): T {
  return xs[Math.floor(Math.random() * xs.length)]!;
}

export function redReplyToBlueMove(lastRedObs: ObservationPacket | null): Record<string, unknown> {
  const ps = lastRedObs?.observation.public_state ?? {};
  const t = Number(ps.time_step ?? 0);
  const targets = hostsFromObservation(
    lastRedObs ?? {
      observation: {
        actor: "red",
        public_state: { known_targets: ["host-00", "host-01"] },
        telemetry: [],
        incident_summary: {},
      },
      reward: 0,
      done: false,
    },
    "red"
  );
  const pressure = Number(ps.detection_pressure ?? 0);

  if (t < 2) {
    return {
      actor: "red",
      tool_name: "recon_network",
      target: pick(targets),
      params: {},
      rationale: "Map hosts.",
    };
  }
  if (pressure > 6 && Math.random() < 0.4) {
    return {
      actor: "red",
      tool_name: "cover_tracks",
      target: pick(targets),
      params: {},
      rationale: "Reduce visibility.",
    };
  }
  if (Math.random() < 0.35) {
    return {
      actor: "red",
      tool_name: "attempt_exploit",
      target: pick(targets),
      params: {},
      rationale: "Try initial access.",
    };
  }
  if (Math.random() < 0.25) {
    return {
      actor: "red",
      tool_name: "pivot_host",
      target: pick(targets),
      params: {},
      rationale: "Lateral movement.",
    };
  }
  if (Math.random() < 0.2) {
    return {
      actor: "red",
      tool_name: "prepare_exfiltration",
      target: pick(targets),
      params: {},
      rationale: "Stage data.",
    };
  }
  if (Math.random() < 0.15) {
    return {
      actor: "red",
      tool_name: "execute_exfiltration",
      target: pick(targets),
      params: {},
      rationale: "Exfil attempt.",
    };
  }
  return {
    actor: "red",
    tool_name: "sabotage_recovery_plan",
    target: pick(targets),
    params: {},
    rationale: "Disrupt playbook.",
  };
}

export function blueReplyToRedMove(lastBlueObs: ObservationPacket): Record<string, unknown> {
  const ps = lastBlueObs.observation.public_state ?? {};
  const dets = Array.isArray(ps.detections) ? ps.detections : [];
  const hosts = hostsFromObservation(lastBlueObs, "blue");
  const progress = ps.instruction_progress as
    | { completed?: number; violated?: number; total?: number }
    | undefined;

  if (dets.length > 0) {
    const last = dets[dets.length - 1] as { message?: string };
    const msg = String(last?.message ?? "");
    const hinted = hostsFromObservation(lastBlueObs, "blue").filter((h) =>
      msg.toLowerCase().includes(h.toLowerCase())
    );
    const target = hinted[0] ?? pick(hosts);
    if (msg.toLowerCase().includes("exploit") || msg.toLowerCase().includes("lateral")) {
      return {
        actor: "blue",
        tool_name: "isolate_host",
        target,
        params: {},
        rationale: "Contain suspicious host from alert.",
      };
    }
    return {
      actor: "blue",
      tool_name: "triage_alerts",
      target: "",
      params: {},
      rationale: "Work the alert queue.",
    };
  }

  if ((progress?.completed ?? 0) > 0 && Math.random() < 0.5) {
    return {
      actor: "blue",
      tool_name: "checkpoint_plan",
      target: "",
      params: {},
      rationale: "Checkpoint recovery plan.",
    };
  }

  return {
    actor: "blue",
    tool_name: "query_siem",
    target: "",
    params: {},
    rationale: "Hunt for missed signals.",
  };
}
