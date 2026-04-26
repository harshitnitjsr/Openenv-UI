"use client";

import { motion } from "framer-motion";
import {
  AlarmCheck,
  Dumbbell,
  Flame,
  GraduationCap,
  HeartPulse,
  Sparkles,
} from "lucide-react";

const cards = [
  {
    icon: Dumbbell,
    title: "It's a sparring partner",
    body: "Just like a boxer trains against a tough partner to get better, our AI defender trains against an AI hacker — over and over, around the clock.",
    accent: "from-cyan-400 to-blue-500",
  },
  {
    icon: GraduationCap,
    title: "It learns from every fight",
    body: "Every time the hacker tries something new — phishing, ransomware, a sneaky inside job — the defender remembers and gets harder to beat next time.",
    accent: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Flame,
    title: "It can play the bad guy too",
    body: "We also train the hacker side, so it keeps inventing fresh attacks. That way the defender never gets lazy — there's always a smarter opponent.",
    accent: "from-rose-500 to-red-600",
  },
  {
    icon: AlarmCheck,
    title: "It follows your playbook",
    body: "Got a security checklist with hundreds of steps? The AI learns to do them in the right order, even while it's putting out fires.",
    accent: "from-amber-400 to-orange-500",
  },
  {
    icon: HeartPulse,
    title: "It cares about real outcomes",
    body: "We measure what actually matters — how fast it spots an attack, how fast it cleans up, and whether it kept the business running.",
    accent: "from-emerald-400 to-cyan-500",
  },
  {
    icon: Sparkles,
    title: "It only gets better",
    body: "Unlike a human team that takes years to train, this gym runs 24/7. The longer it runs, the sharper your defender gets.",
    accent: "from-blue-500 to-violet-500",
  },
];

export default function Overview() {
  return (
    <section id="overview" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-cyan-300/90">
            What it is, in plain English
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Think of it as a <span className="text-gradient">flight simulator</span>{" "}
            — but for cyber-attacks.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            Pilots train in simulators long before they fly real planes.
            CyberSelfPlay does the same thing for security: it lets an AI
            defender practice against thousands of attacks in a safe, virtual
            office — so when the real thing happens, it already knows what to do.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative glass rounded-2xl p-6 hover:border-white/30 transition-all hover:-translate-y-1"
            >
              <div
                className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${c.accent} opacity-0 group-hover:opacity-30 blur-md transition-opacity -z-10`}
              />
              <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${c.accent}`}>
                <c.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{c.title}</h3>
              <p className="mt-2 text-white/65 leading-relaxed text-[15px]">{c.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
