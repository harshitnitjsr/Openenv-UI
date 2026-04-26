"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Database,
  GanttChart,
  Gauge,
  Globe,
  GitMerge,
  Layers,
  Server,
  Shield,
  Swords,
  Workflow as WorkflowIcon,
} from "lucide-react";

const blocks: {
  id: string;
  title: string;
  sub: string;
  icon: typeof Server;
  color: string;
  col: number;
  row: number;
}[] = [
  // Row 1 — Self-play stack
  { id: "blue", title: "Blue Learner", sub: "TRL SFT + LoRA / GRPO", icon: Shield, color: "from-cyan-400 to-blue-500", col: 1, row: 1 },
  { id: "league", title: "League Pool", sub: "PFSP opponent sampling", icon: Layers, color: "from-violet-500 to-fuchsia-500", col: 2, row: 1 },
  { id: "red", title: "Red Pool", sub: "Co-evolving attackers", icon: Swords, color: "from-rose-500 to-red-600", col: 3, row: 1 },
  { id: "psro", title: "PSRO Meta-Solver", sub: "Replicator dynamics", icon: GitMerge, color: "from-pink-500 to-fuchsia-500", col: 4, row: 1 },

  // Row 2 — OpenEnv API
  { id: "api", title: "OpenEnv API (FastAPI)", sub: "Step / Reset / Info / Artifacts", icon: Server, color: "from-blue-500 to-indigo-500", col: 1, row: 2 },
  { id: "rubric", title: "Rubric Engine", sub: "Composes r_R, r_B per step", icon: WorkflowIcon, color: "from-amber-400 to-orange-500", col: 2, row: 2 },
  { id: "metrics", title: "POSG Metrics", sub: "MTTD · MTTR · ρ_inst · ν_inst", icon: Gauge, color: "from-emerald-400 to-cyan-500", col: 3, row: 2 },
  { id: "curriculum", title: "Curriculum Manager", sub: "Auto-escalating scenarios", icon: GanttChart, color: "from-orange-400 to-rose-500", col: 4, row: 2 },

  // Row 3 — World
  { id: "sim", title: "Hidden-State Simulator", sub: "Cyber range with foothold→exfil dynamics", icon: Brain, color: "from-violet-500 to-blue-500", col: 1, row: 3 },
  { id: "world", title: "Enterprise World", sub: "Hosts · privileges · network · missions", icon: Globe, color: "from-cyan-400 to-emerald-400", col: 2, row: 3 },
  { id: "missions", title: "Mission List", sub: "40 / 120 / 300 ordered instructions", icon: Database, color: "from-fuchsia-500 to-violet-500", col: 3, row: 3 },
  { id: "artifacts", title: "Artifacts Store", sub: "Logs · CSVs · plots · LoRA weights", icon: Database, color: "from-blue-500 to-cyan-400", col: 4, row: 3 },
];

const lines: [string, string][] = [
  ["blue", "league"],
  ["league", "red"],
  ["red", "psro"],
  ["psro", "league"],
  ["blue", "api"],
  ["red", "api"],
  ["api", "rubric"],
  ["api", "metrics"],
  ["api", "curriculum"],
  ["api", "sim"],
  ["sim", "world"],
  ["sim", "missions"],
  ["api", "artifacts"],
];

export default function Architecture() {
  return (
    <section id="architecture" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/15 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-violet-600/15 blur-[160px] rounded-full" />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-emerald-300">
            System Architecture
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            One environment. <span className="text-gradient-cyber">Two policies.</span>{" "}
            Continuous co-evolution.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            CyberSelfPlay wires a hidden-state cyber simulator to an OpenEnv API, with a
            self-play training stack on top. Every block is a real module in the repo.
          </p>
        </motion.div>

        <div className="mt-14 glass-strong rounded-3xl p-6 md:p-10 relative">
          {/* SVG connection lines */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="line-grad" x1="0" x2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.55" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {blocks.map((b, i) => (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: i * 0.04 }}
                className="group relative"
              >
                <div className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${b.color} opacity-25 blur-md group-hover:opacity-50 transition-opacity`} />
                <div className="relative h-full glass rounded-2xl p-4 hover:border-white/30 transition">
                  <div className={`inline-flex p-2 rounded-lg bg-gradient-to-br ${b.color}`}>
                    <b.icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="mt-3 text-sm font-semibold text-white">{b.title}</div>
                  <div className="mt-1 text-[12px] text-white/55 leading-relaxed">{b.sub}</div>

                  {/* status dot */}
                  <div className="absolute top-3 right-3 flex items-center gap-1">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
                      <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-3 text-[12px] text-white/55">
            <div className="flex items-center gap-2">
              <span className="w-3 h-px bg-gradient-to-r from-cyan-400 to-violet-500" />
              <span>Self-play training stack</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-px bg-gradient-to-r from-blue-400 to-emerald-400" />
              <span>OpenEnv-compliant server</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-px bg-gradient-to-r from-violet-500 to-pink-500" />
              <span>Hidden-state simulator + missions</span>
            </div>
          </div>
        </div>

        {/* Episode loop subdiagram */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid lg:grid-cols-3 gap-5"
        >
          {[
            {
              title: "Red attacks",
              sub: "a_t^R sampled from current Red opponent",
              icon: Swords,
              color: "from-rose-500 to-red-600",
            },
            {
              title: "Env transitions",
              sub: "T(s'|s,a^R,a^B) updates the hidden world; rubric emits r_R, r_B",
              icon: Brain,
              color: "from-violet-500 to-fuchsia-500",
            },
            {
              title: "Blue executes",
              sub: "a_t^B = next_instruction ∪ defense; ρ_inst, ν_inst surfaced",
              icon: Shield,
              color: "from-cyan-400 to-blue-500",
            },
          ].map((b, i) => (
            <div key={b.title} className="glass rounded-2xl p-5 flex items-start gap-4">
              <div className={`p-2.5 rounded-lg bg-gradient-to-br ${b.color}`}>
                <b.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/45">
                  Turn step {i + 1}
                </div>
                <div className="mt-0.5 text-base font-semibold text-white">{b.title}</div>
                <div className="mt-1 text-[13px] text-white/65 leading-relaxed">{b.sub}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
