"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  Clock,
  Eye,
  Lock,
  Network,
  Play,
  Shield,
  Sparkles,
  Swords,
} from "lucide-react";
import ParticleField from "./ParticleField";

const floatingChips = [
  { icon: Shield,  label: "AI Defender",   cls: "from-cyan-400 to-blue-500",      delay: 0,   x: "8%",  y: "16%" },
  { icon: Swords,  label: "AI Attacker",   cls: "from-rose-500 to-red-600",       delay: 0.4, x: "85%", y: "14%" },
  { icon: Brain,   label: "Smart Coach",   cls: "from-violet-500 to-fuchsia-500", delay: 0.8, x: "82%", y: "70%" },
  { icon: Network, label: "Virtual Office", cls: "from-emerald-400 to-cyan-500",  delay: 1.1, x: "10%", y: "72%" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="absolute inset-0">
        <ParticleField />
      </div>
      <div className="absolute -top-40 -left-40 w-[520px] h-[520px] bg-blue-600/30 blur-[160px] rounded-full" />
      <div className="absolute -top-20 right-0 w-[480px] h-[480px] bg-violet-600/30 blur-[160px] rounded-full" />
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[400px] bg-fuchsia-600/20 blur-[180px] rounded-full" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs uppercase tracking-[0.18em] text-white/80"
            >
              <span className="relative flex w-2 h-2">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-emerald-400" />
              </span>
              Live · Talk to the AI defender below
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.04]"
            >
              An AI security guard
              <br />
              that <span className="text-gradient">never stops learning</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl leading-relaxed"
            >
              <span className="text-white">CyberSelfPlay</span> is a virtual training
              ground where two AIs battle each other 24/7 — one playing the hacker,
              the other playing the defender. Every attack the hacker invents,
              the defender learns to stop. By the time real attackers come, our
              AI has already seen them.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#try"
                className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-white overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500" />
                <span className="absolute inset-0 bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                <Play className="relative w-4 h-4" />
                <span className="relative">Try it now</span>
                <ArrowRight className="relative w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#how"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-white/85 border border-white/15 hover:border-white/40 hover:bg-white/5 transition"
              >
                See how it works
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl"
            >
              {[
                { icon: Clock,    k: "24/7",  v: "Always training" },
                { icon: Eye,      k: "1,000s", v: "Attacks practiced" },
                { icon: Sparkles, k: "Smarter", v: "Every single day" },
                { icon: Lock,     k: "Private", v: "Runs in your cloud" },
              ].map((s) => (
                <div
                  key={s.v}
                  className="glass rounded-xl p-3.5 flex items-center gap-3 hover:border-white/30 transition"
                >
                  <div className="p-2 rounded-lg bg-white/5">
                    <s.icon className="w-4 h-4 text-cyan-300" />
                  </div>
                  <div>
                    <div className="text-base font-semibold text-white leading-none">{s.k}</div>
                    <div className="text-[11px] uppercase tracking-wider text-white/55 mt-1">
                      {s.v}
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: animated orbital diagram */}
          <div className="lg:col-span-5 relative h-[460px] lg:h-[560px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="absolute w-[360px] h-[360px] rounded-full border border-white/10" />
              <div className="absolute w-[260px] h-[260px] rounded-full border border-white/10" />
              <div className="absolute w-[160px] h-[160px] rounded-full border border-white/10" />
              <div
                className="absolute w-[360px] h-[360px] rounded-full border border-violet-500/20"
                style={{
                  animation: "spin 22s linear infinite",
                  borderStyle: "dashed",
                }}
              />
              <div
                className="absolute w-[260px] h-[260px] rounded-full border border-cyan-400/25"
                style={{
                  animation: "spin 16s linear infinite reverse",
                  borderStyle: "dashed",
                }}
              />

              <div className="relative">
                <div className="absolute inset-0 blur-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 opacity-60 rounded-full" />
                <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#0b1226] to-[#0a0f1f] border border-white/15 flex items-center justify-center">
                  <div className="absolute inset-2 rounded-full border border-cyan-400/30 animate-[spin_8s_linear_infinite]" />
                  <Brain className="w-12 h-12 text-cyan-300" strokeWidth={1.4} />
                </div>
                <div className="mt-3 text-center text-xs uppercase tracking-[0.22em] text-white/60">
                  AI Brain
                </div>
              </div>

              {floatingChips.map((c) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + c.delay, duration: 0.5 }}
                  style={{ left: c.x, top: c.y }}
                  className="absolute"
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: c.delay }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl glass`}
                  >
                    <div className={`p-1.5 rounded-md bg-gradient-to-br ${c.cls}`}>
                      <c.icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-white/90">{c.label}</span>
                  </motion.div>
                </motion.div>
              ))}

              <div className="absolute w-[360px] h-[360px] rounded-full overflow-hidden">
                <div
                  className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent"
                  style={{ animation: "scan 4s ease-in-out infinite" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--color-bg-base)]" />
    </section>
  );
}
