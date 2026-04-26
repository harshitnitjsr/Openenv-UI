"use client";

import { motion } from "framer-motion";
import {
  Boxes,
  Container,
  CloudUpload,
  Crosshair,
  FileCog,
  FlaskConical,
  GanttChart,
  Layers,
  PackageCheck,
  Rocket,
  ShieldCheck,
  TerminalSquare,
} from "lucide-react";

const features = [
  { icon: Boxes,          title: "OpenEnv compliant",     body: "Drop-in with the OpenEnv ecosystem; standard step / reset / info routes." },
  { icon: Container,      title: "Docker / HF Spaces",     body: "make docker-build and ship to a Hugging Face Space (Docker SDK) without code changes." },
  { icon: ShieldCheck,    title: "Safe defaults",          body: "Training never auto-runs unless you explicitly set RUN_TRAIN_ON_STARTUP=1." },
  { icon: GanttChart,     title: "Adaptive curriculum",    body: "Auto-escalates small → medium → large scenarios when ρ_inst ≥ 0.6." },
  { icon: Crosshair,      title: "Cyber KPIs built-in",    body: "MTTD, MTTR, exfil rate, critical-asset compromise, instruction completion." },
  { icon: FlaskConical,   title: "TRL SFT + LoRA / GRPO",  body: "Bring your own LLM. Use SFT for stability or GRPO for sharper policy improvement." },
  { icon: Layers,         title: "League self-play",       body: "PFSP opponent sampling and a PSRO replicator meta-solver, both auditable." },
  { icon: TerminalSquare, title: "One-file demo",          body: "python run_demo.py runs 8 stages back-to-back and writes a summary JSON." },
  { icon: FileCog,        title: "Pluggable rubrics",      body: "Compose your own r_R / r_B from a small library of dense + delayed terms." },
  { icon: PackageCheck,   title: "Batteries-included",     body: "FastAPI server, smoke tests, plots, CSVs, and a Colab notebook ready to run." },
  { icon: CloudUpload,    title: "Hub upload",             body: "HF_TOKEN + HF_MODEL_REPO pushes the trained Blue policy automatically." },
  { icon: Rocket,         title: "Production-shaped",      body: "Designed so the same code path runs locally, in Docker, and on a HF Space." },
];

export default function Features() {
  return (
    <section className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-blue-300">
            Why teams pick it
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Everything you need to ship a{" "}
            <span className="text-gradient">self-improving</span> defender.
          </h2>
        </motion.div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group glass rounded-xl p-5 hover:border-white/30 transition-all hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-white/10 group-hover:border-white/30 transition">
                  <f.icon className="w-4 h-4 text-cyan-300" />
                </div>
                <h3 className="text-sm font-semibold text-white">{f.title}</h3>
              </div>
              <p className="mt-3 text-[13.5px] text-white/65 leading-relaxed">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
