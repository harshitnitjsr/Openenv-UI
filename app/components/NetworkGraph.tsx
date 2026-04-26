"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import type { ObservationPacket } from "../lib/openEnvSession";
import { hostsFromObservation } from "../lib/hostHints";

type Props = {
  /** Latest observation from the human player's perspective */
  obs: ObservationPacket | null;
  side: "blue" | "red";
  /** Highlight hosts mentioned in the last action line */
  lastActionHost?: string;
};

export default function NetworkGraph({ obs, side, lastActionHost }: Props) {
  const hosts = useMemo(() => {
    if (!obs) return ["host-00", "host-01", "host-02"];
    return hostsFromObservation(obs, side);
  }, [obs, side]);

  const layout = useMemo(() => {
    const n = Math.max(hosts.length, 1);
    const cx = 180;
    const cy = 110;
    const r = 78;
    return hosts.map((id, i) => {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2;
      return {
        id,
        x: cx + r * Math.cos(a),
        y: cy + r * Math.sin(a),
      };
    });
  }, [hosts]);

  const alertHosts = useMemo(() => {
    if (!obs) return new Set<string>();
    const ps = obs.observation.public_state;
    const s = new Set<string>();
    const dets = Array.isArray(ps.detections) ? ps.detections : [];
    for (const d of dets) {
      if (d && typeof d === "object" && "message" in d) {
        const msg = String((d as { message?: string }).message ?? "");
        if (/exploit|lateral|suspicious|persistence|transfer/i.test(msg)) {
          for (const h of hosts) {
            if (msg.toLowerCase().includes(h.toLowerCase())) s.add(h);
          }
        }
      }
    }
    return s;
  }, [obs, hosts]);

  return (
    <div className="glass rounded-2xl p-4 h-full min-h-[260px]">
      <div className="text-[11px] uppercase tracking-[0.18em] text-white/45 mb-2">
        Hosts ({side === "blue" ? "blue" : "red"} view)
      </div>
      <svg viewBox="0 0 360 220" className="w-full h-[200px]">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {layout.map((a, i) =>
          layout.slice(i + 1).map((b) => (
            <motion.line
              key={`${a.id}-${b.id}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="rgba(148,163,184,0.25)"
              strokeWidth={1}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.6 }}
            />
          ))
        )}
        {layout.map((node) => {
          const isAction = lastActionHost && node.id === lastActionHost;
          const isAlert = alertHosts.has(node.id);
          const fill = isAction
            ? "#22d3ee"
            : isAlert
              ? "#fb7185"
              : "rgba(15,23,42,0.9)";
          const stroke = isAction
            ? "#67e8f9"
            : isAlert
              ? "#fda4af"
              : "rgba(148,163,184,0.5)";
          return (
            <g key={node.id}>
              <circle
                cx={node.x}
                cy={node.y}
                r={22}
                fill={fill}
                stroke={stroke}
                strokeWidth={2}
                filter={isAction ? "url(#glow)" : undefined}
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                className="fill-white text-[9px] font-mono"
              >
                {node.id.length > 8 ? node.id.slice(0, 7) + "…" : node.id}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-white/45">
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-cyan-400" /> last action
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-400" /> alert-linked
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-slate-600" /> other
        </span>
      </div>
    </div>
  );
}
