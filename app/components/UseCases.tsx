"use client";

import { motion } from "framer-motion";
import {
  Banknote,
  Building2,
  Cable,
  Factory,
  GraduationCap,
  Hospital,
  Lock,
  Plane,
  ShieldHalf,
  Siren,
  Stethoscope,
  Truck,
  Zap,
} from "lucide-react";
import { useState } from "react";

const cases = [
  {
    icon: Banknote,
    title: "Banks & online payments",
    industry: "Banking & finance",
    color: "from-emerald-400 to-cyan-500",
    chip: "Always-on customer service",
    summary:
      "Banks can't afford downtime. The AI defender practices stopping ransomware and fraud while making sure ATMs, mobile apps, and payments keep working for customers.",
    bullets: [
      "Stops attacks fast without freezing customer transactions",
      "Knows your bank's response playbook by heart",
      "Sees brand-new tricks before they hit your real systems",
      "Gives the board a clear, simple 'how ready are we?' score",
    ],
  },
  {
    icon: Hospital,
    title: "Hospitals & clinics",
    industry: "Healthcare",
    color: "from-rose-400 to-pink-500",
    chip: "Patient safety first",
    summary:
      "When ransomware hits a hospital, lives are on the line. The AI is trained to stop attacks while keeping life-critical equipment — patient monitors, imaging, records — running.",
    bullets: [
      "Treats patient monitors and ICU systems as untouchable",
      "Practices for everything from phishing to full-blown ransomware",
      "Helps small IT teams handle big incidents calmly",
      "Gives each department a clear readiness scorecard",
    ],
  },
  {
    icon: Factory,
    title: "Factories & manufacturing",
    industry: "Manufacturing",
    color: "from-amber-400 to-orange-500",
    chip: "Keeps the line moving",
    summary:
      "Factory machines are old and hard to update. The AI learns to spot attackers sneaking from the office network into the production floor — before they reach the machines that build your product.",
    bullets: [
      "Knows the difference between office and factory equipment",
      "Practices catching slow, patient attackers who hide for weeks",
      "Learns from new attacks discovered anywhere in the world",
      "Train once, protect every plant",
    ],
  },
  {
    icon: Zap,
    title: "Power grids & utilities",
    industry: "Energy",
    color: "from-yellow-400 to-orange-500",
    chip: "Keeps the lights on",
    summary:
      "A blackout caused by hackers is a national emergency. The AI rehearses how to isolate damage, restore power in the right order, and bring everything back online — even if it can only see part of the grid.",
    bullets: [
      "Practices long, complex recovery procedures",
      "Counts partial recovery as progress — no all-or-nothing",
      "Spots multi-stage attacks across many substations",
      "Explains every action so regulators can audit it",
    ],
  },
  {
    icon: Plane,
    title: "Aerospace & defense suppliers",
    industry: "Aerospace & defense",
    color: "from-blue-500 to-indigo-500",
    chip: "Tight supply chains",
    summary:
      "Big aerospace companies depend on hundreds of small suppliers. Hackers love the weakest link. The AI defender practices spotting attacks that hop from supplier to supplier toward sensitive designs.",
    bullets: [
      "Learns the trust graph of your whole supplier network",
      "Knows which recovery paths are allowed by export rules",
      "Practices catching SolarWinds-style supply-chain attacks",
      "Doubles as a readiness check for government contracts",
    ],
  },
  {
    icon: Truck,
    title: "Ports, ships & logistics",
    industry: "Transportation",
    color: "from-cyan-400 to-blue-500",
    chip: "Goods keep moving",
    summary:
      "When Maersk got hit with NotPetya in 2017, it was offline for 10 days. The AI practices keeping cranes, berth assignments, and shipping schedules running while it cleans up an attack.",
    bullets: [
      "Knows the standard 'clear the port' procedures",
      "Tracks cost in dollars per hour vessels sit idle",
      "Gives leadership a real recovery-time number",
      "Powers practice drills with real, replayable scenarios",
    ],
  },
  {
    icon: Building2,
    title: "Office IT & corporate networks",
    industry: "Corporate IT",
    color: "from-violet-500 to-fuchsia-500",
    chip: "For any business",
    summary:
      "Replace boring slide-deck 'tabletop' security drills with an AI hacker that actually attacks — and an AI defender that actually responds. Find the gaps in your playbook before a real attacker does.",
    bullets: [
      "Generates exec-ready 'where we won, where we lost' reports",
      "Adapts to each business unit's specific playbook",
      "Always picks the toughest sparring opponent",
      "Highlights the top weak spots to fix first",
    ],
  },
  {
    icon: GraduationCap,
    title: "Schools & universities",
    industry: "Education",
    color: "from-fuchsia-500 to-pink-500",
    chip: "Hands-on learning",
    summary:
      "Cybersecurity students learn far more by doing than by reading. CyberSelfPlay is a complete teaching gym — students can watch matches, build their own scenarios, and compete on a leaderboard.",
    bullets: [
      "Free and open — drops into any course",
      "Every match is recorded for grading and review",
      "Difficulty grows as students get better",
      "Runs in the browser — no setup hassle",
    ],
  },
  {
    icon: ShieldHalf,
    title: "Vendor risk & compliance",
    industry: "Risk & compliance",
    color: "from-blue-500 to-cyan-400",
    chip: "Beyond questionnaires",
    summary:
      "Stop relying on vendors filling out long security surveys. Let the AI hacker probe their actual controls in a safe simulation, and get a real score — not a checkbox.",
    bullets: [
      "Each vendor becomes a unique simulated scenario",
      "Get a clear, numeric 'how exposed are we?' score",
      "Re-runs automatically as new attacks are discovered",
      "Every score is backed by a replay an auditor can watch",
    ],
  },
  {
    icon: Siren,
    title: "Security testing teams",
    industry: "Penetration testing",
    color: "from-rose-500 to-red-600",
    chip: "Tireless practice partner",
    summary:
      "Hire an AI sparring hacker that never sleeps. It invents fresh, multi-step attacks against your defenses around the clock — finding gaps faster than any human team could.",
    bullets: [
      "Discovers attack chains a human wouldn't think of",
      "Plug in your own attack techniques to test against",
      "Generates a clear list of blind spots in your monitoring",
      "Pairs with the testing tools you already use",
    ],
  },
  {
    icon: Cable,
    title: "Mobile & telecom networks",
    industry: "Telecommunications",
    color: "from-emerald-400 to-blue-500",
    chip: "Always-on connectivity",
    summary:
      "Phone and 5G networks are giant moving targets. The AI defender practices keeping calls and data flowing while it cleans out attackers — a long, multi-step recovery it has to get right.",
    bullets: [
      "Ready-made scenarios for the most attacked components",
      "Knows how to stop signaling-storm attacks",
      "Discovers ways attackers escape between network slices",
      "Gives operators a carrier-grade resilience score",
    ],
  },
  {
    icon: Stethoscope,
    title: "Connected medical devices",
    industry: "Medical devices",
    color: "from-pink-500 to-rose-500",
    chip: "Devices that can't be patched",
    summary:
      "Many medical devices can't be updated while in use. The AI learns how to protect them by tightening the network around them — different rules for IV pumps vs. MRI machines.",
    bullets: [
      "Custom training for each kind of device",
      "Knows the safe ways to lock things down",
      "Spots attackers crossing from office to clinical networks",
      "Gives hospital leaders a fleet-wide risk dashboard",
    ],
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const c = cases[active];

  return (
    <section id="use-cases" className="relative py-28 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute -top-40 right-1/3 w-[700px] h-[700px] bg-violet-600/15 blur-[200px] rounded-full" />

      <div className="mx-auto max-w-7xl px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-amber-300">
            Where it helps
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            12 places it can <span className="text-gradient">make a real difference</span>.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            The same AI defender, trained for whatever industry you're in.
            Tap any one to see how it would help.
          </p>
        </motion.div>

        <div className="mt-14 grid lg:grid-cols-12 gap-6">
          {/* tabs */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-2.5">
              {cases.map((u, i) => {
                const isActive = active === i;
                return (
                  <button
                    key={u.title}
                    onClick={() => setActive(i)}
                    className={`group relative text-left rounded-xl p-3 transition-all overflow-hidden ${
                      isActive
                        ? "glass-strong border-white/30"
                        : "glass hover:border-white/25"
                    }`}
                  >
                    {isActive && (
                      <span
                        className={`absolute -inset-px rounded-xl bg-gradient-to-br ${u.color} opacity-30 blur-md`}
                      />
                    )}
                    <div className="relative flex items-center gap-2.5">
                      <div
                        className={`p-1.5 rounded-md bg-gradient-to-br ${u.color} ${
                          isActive ? "scale-110" : "opacity-80"
                        } transition`}
                      >
                        <u.icon className="w-3.5 h-3.5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[12.5px] font-medium text-white truncate">
                          {u.title}
                        </div>
                        <div className="text-[10.5px] uppercase tracking-wider text-white/45 truncate">
                          {u.industry}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* detail */}
          <div className="lg:col-span-7">
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="glass-strong rounded-3xl p-7 relative overflow-hidden h-full"
            >
              <div
                className={`absolute -top-24 -right-24 w-72 h-72 bg-gradient-to-br ${c.color} opacity-25 blur-3xl rounded-full`}
              />
              <div className="flex items-center gap-3 mb-5">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${c.color}`}>
                  <c.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/50">
                    {c.industry}
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{c.title}</h3>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full glass text-[11px] tracking-wider uppercase text-white/70 mb-4">
                <Lock className="w-3 h-3" />
                {c.chip}
              </div>

              <p className="text-white/80 leading-relaxed text-[15.5px]">{c.summary}</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {c.bullets.map((b) => (
                  <div
                    key={b}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <span className={`mt-1 block w-1.5 h-1.5 rounded-full bg-gradient-to-br ${c.color}`} />
                    <span className="text-[13.5px] text-white/75 leading-relaxed">{b}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
                <span>Example {active + 1} of {cases.length}</span>
                <span>Same AI · different setting</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
