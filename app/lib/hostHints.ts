import type { ObservationPacket } from "./openEnvSession";

const HOST_RE = /\b(host-\d{2}|db-01|dc-01|payments-01)\b/gi;

export function extractHostsFromText(text: string): string[] {
  const found = new Set<string>();
  let m: RegExpExecArray | null;
  const r = new RegExp(HOST_RE.source, HOST_RE.flags);
  while ((m = r.exec(text)) !== null) {
    found.add(m[1].toLowerCase());
  }
  const out: string[] = [];
  for (const h of found) {
    const n = h.match(/^host-(\d+)$/i);
    if (n) out.push(`host-${n[1].padStart(2, "0")}`);
    else out.push(h);
  }
  return [...new Set(out)];
}

export function hostsFromObservation(obs: ObservationPacket, side: "blue" | "red"): string[] {
  const ps = obs.observation.public_state ?? {};
  const tel = obs.observation.telemetry ?? [];
  const hosts = new Set<string>();

  if (side === "red") {
    const kt = ps.known_targets;
    if (Array.isArray(kt)) {
      for (const x of kt) {
        if (typeof x === "string") hosts.add(x);
      }
    }
  }

  for (const t of tel) {
    if (t && typeof t === "object" && "message" in t) {
      const msg = String((t as { message?: string }).message ?? "");
      for (const h of extractHostsFromText(msg)) hosts.add(h);
    }
  }

  const dets = ps.detections;
  if (Array.isArray(dets)) {
    for (const d of dets) {
      if (d && typeof d === "object" && "message" in d) {
        const msg = String((d as { message?: string }).message ?? "");
        for (const h of extractHostsFromText(msg)) hosts.add(h);
      }
    }
  }

  const list = [...hosts];
  if (list.length === 0) list.push("host-00", "host-01", "host-02");
  return list.sort();
}
