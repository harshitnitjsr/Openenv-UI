"use client";

import { motion } from "framer-motion";
import { Sigma, FunctionSquare, Calculator, Activity } from "lucide-react";

const blocks = [
  {
    icon: Sigma,
    title: "POSG Game Tuple",
    color: "from-cyan-400 to-blue-500",
    formula: "𝒢 = ⟨ S, 𝒜_R, 𝒜_B, 𝒪_R, 𝒪_B, T, Z_R, Z_B, r_R, r_B, γ ⟩",
    body: "The whole world is a partially observable stochastic game. Each player has its own action / observation space; only the simulator sees the latent state.",
  },
  {
    icon: FunctionSquare,
    title: "Per-player Objective",
    color: "from-violet-500 to-fuchsia-500",
    formula: "J_i(π_i, π_-i) = 𝔼[ Σ_t γ^t · r_i(s_t, a_t^R, a_t^B) ]",
    body: "Both Red and Blue maximize discounted return against the other's policy — coupled reward, near-zero-sum, but with collateral.",
  },
  {
    icon: Calculator,
    title: "Coupled Reward",
    color: "from-emerald-400 to-cyan-500",
    formula: "r_B = − r_R − λ · C_collateral",
    body: "Blue is rewarded for hurting Red, but penalized for collateral disruption to the enterprise. Forces nuanced, business-aware defense.",
  },
  {
    icon: Sigma,
    title: "Blue Reward Law",
    color: "from-blue-500 to-indigo-500",
    formula:
      "r_B = v₁·detect + v₂·contain + v₃·recover − v₄·exfil + v₅·instr_progress + v₆·checkpoint − v₇·violation + v₈·ρ_inst − η_B",
    body: "Dense detection / containment shaping, delayed checkpoint bonuses, and a final completion ratio term ρ_inst tie short-term defense to long-horizon mission success.",
  },
  {
    icon: Sigma,
    title: "Red Reward Law",
    color: "from-rose-500 to-red-600",
    formula:
      "r_R = w₁·foothold + w₂·priv + w₃·lateral + w₄·exfil − w₅·detect + w₆·plan_sabotage − η_R",
    body: "Red gets paid for the kill chain: initial access, escalation, lateral movement, exfiltration — and for sabotaging Blue's mission plan.",
  },
  {
    icon: Activity,
    title: "PFSP Sampling Weight",
    color: "from-amber-400 to-orange-500",
    formula: "p_j ∝ f(w_j),   f(w) = w·(1 − w)",
    body: "Opponents whose win-rate sits near 50% get the highest weight. Trivial and hopeless matchups die off automatically.",
  },
  {
    icon: FunctionSquare,
    title: "PSRO Replicator Step",
    color: "from-pink-500 to-fuchsia-500",
    formula: "p_i' ∝ p_i · (1 + η · (u_i − ū)),    ū = Σ_i p_i · u_i",
    body: "After each league round, the meta-strategy is updated by a discrete replicator dynamic — concentrating mass on policies that beat the current population.",
  },
  {
    icon: Calculator,
    title: "Cyber KPIs",
    color: "from-violet-500 to-blue-500",
    formula:
      "MTTD = t_first_detect − t_first_compromise   |   MTTR = t_recover − t_first_detect",
    body: "Mean time to detect & recover are surfaced every step under observation.metadata['posg_metrics'] alongside ρ_inst, ν_inst.",
  },
];

export default function MathSection() {
  return (
    <section id="math" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-pink-300">
            The math behind it
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            <span className="text-gradient">Provable structure.</span>{" "}
            Not vibes.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            CyberSelfPlay isn't a cosmetic RL demo — it's grounded in game theory and
            multi-agent learning. Every reward, weight, and metric maps to a formula
            you can audit.
          </p>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {blocks.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              className="group relative glass rounded-2xl p-6 hover:border-white/30 transition"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${b.color}`}>
                  <b.icon className="w-4 h-4 text-white" />
                </div>
                <div className="text-sm font-semibold text-white">{b.title}</div>
              </div>
              <pre className="cyber-code !text-[13px] whitespace-pre-wrap break-words">
                {b.formula}
              </pre>
              <p className="mt-4 text-sm text-white/65 leading-relaxed">{b.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
