"use client";

import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Dumbbell,
  Layers,
  Rocket,
  Sparkles,
  Swords,
} from "lucide-react";
import { useState } from "react";

const steps = [
  {
    n: "01",
    icon: Layers,
    title: "Build a virtual office",
    color: "from-cyan-400 to-blue-500",
    summary:
      "We create a safe copy of a company network — laptops, servers, files, the works — that lives entirely inside our simulator. No real data is ever at risk.",
    details: [
      "Looks and behaves like a real office computer network",
      "Has fake employees, fake emails, and a list of important files",
      "Comes with a recovery plan — the steps the defender should follow",
      "Can be sized small (60 turns) up to large (180 turns of action)",
    ],
  },
  {
    n: "02",
    icon: Swords,
    title: "Pick a tough opponent",
    color: "from-rose-500 to-red-600",
    summary:
      "We line up an AI hacker that's just hard enough to be a real test — not a pushover, not unbeatable. The training stays at the perfect difficulty.",
    details: [
      "We keep a roster of past AI hackers, each with different tricks",
      "We pick whichever one wins about half the time — that's where learning happens fastest",
      "Easy opponents and impossible ones get retired automatically",
      "Over time the roster grows with sharper and sharper attackers",
    ],
  },
  {
    n: "03",
    icon: Dumbbell,
    title: "Let them fight it out",
    color: "from-violet-500 to-fuchsia-500",
    summary:
      "The AI hacker tries to break in — phishing, malware, sneaky lateral moves. The AI defender tries to catch it, contain it, and follow the recovery checklist at the same time.",
    details: [
      "Both sides only see what a real attacker or defender would see — no cheating",
      "Defender gets points for spotting attacks early and following the plan",
      "Attacker gets points for staying hidden, escalating, or stealing data",
      "We score every move so the AI knows what worked and what didn't",
    ],
  },
  {
    n: "04",
    icon: Sparkles,
    title: "Teach the defender",
    color: "from-emerald-400 to-cyan-500",
    summary:
      "After each match, we feed the recording back to the defender so it remembers what worked. It comes back smarter for the next round.",
    details: [
      "The AI studies its replays, just like a chess player reviewing games",
      "We use modern fine-tuning techniques (the same ones behind ChatGPT)",
      "The improved defender becomes the new champion to beat",
      "All this happens automatically, no human has to label anything",
    ],
  },
  {
    n: "05",
    icon: Award,
    title: "Show the results",
    color: "from-amber-400 to-orange-500",
    summary:
      "We measure what actually matters: How fast did it spot the attack? How fast did it recover? Did it finish the recovery plan? You see clear numbers, not buzzwords.",
    details: [
      "Time to detect — how quickly the defender noticed something was wrong",
      "Time to recover — how quickly normal operations were restored",
      "Plan completion — did it finish the recovery checklist properly?",
      "Charts, replays, and reports are saved so you can audit every match",
    ],
  },
  {
    n: "06",
    icon: Rocket,
    title: "Use it in the real world",
    color: "from-pink-500 to-fuchsia-500",
    summary:
      "Once the defender is good enough, you can plug it into your security team as a co-pilot — suggesting next steps during a real incident, 24/7.",
    details: [
      "Runs in your own cloud — your data stays yours",
      "Works alongside your existing tools and team",
      "Keep training in the background so it stays current with new threats",
      "No deep learning expertise required to use it day-to-day",
    ],
  },
];

export default function Workflow() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section id="how" className="relative py-28">
      <div className="absolute inset-0 cyber-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="mx-auto max-w-7xl px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-violet-300">
            How it works
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Six steps from <span className="text-gradient">empty room</span> to a
            ready-to-deploy AI defender.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            Tap any step to learn more. Everything happens automatically — you
            kick it off and the AI does the practice.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 relative">
            <div className="absolute left-[26px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/0 via-violet-500/40 to-pink-500/0" />
            <div className="space-y-3">
              {steps.map((s, i) => {
                const isActive = active === i;
                return (
                  <motion.button
                    key={s.n}
                    onClick={() => setActive(i)}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    className={`w-full text-left flex items-start gap-5 p-4 rounded-2xl transition-all ${
                      isActive
                        ? "glass-strong border-white/30"
                        : "border border-transparent hover:bg-white/[0.03]"
                    }`}
                  >
                    <div
                      className={`relative flex-shrink-0 w-[52px] h-[52px] rounded-xl flex items-center justify-center bg-gradient-to-br ${s.color} ${
                        isActive ? "scale-110 shadow-lg shadow-violet-500/30" : "opacity-80"
                      } transition-all`}
                    >
                      {isActive && (
                        <span className="absolute inset-0 rounded-xl animate-ping bg-white/20" />
                      )}
                      <s.icon className="relative w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-white/50">{s.n}</span>
                        <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                      </div>
                      <p className="mt-1 text-sm text-white/60 line-clamp-2">{s.summary}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start">
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-strong rounded-2xl p-6 relative overflow-hidden"
            >
              <div
                className={`absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br ${step.color} opacity-20 blur-3xl rounded-full`}
              />
              <div className="flex items-center gap-3 mb-5">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${step.color}`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs font-mono text-white/50">STEP {step.n}</div>
                  <div className="text-xl font-semibold text-white">{step.title}</div>
                </div>
              </div>
              <p className="text-white/75 leading-relaxed">{step.summary}</p>
              <div className="mt-5 space-y-2.5">
                {step.details.map((d) => (
                  <div key={d} className="flex items-start gap-2.5 text-sm text-white/75">
                    <CheckCircle2 className="w-4 h-4 text-cyan-300 flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{d}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
                <span>What happens here</span>
                <span>Step {active + 1} of {steps.length}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
