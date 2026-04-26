"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Lightbulb,
  Mail,
  MessageSquareText,
  Play,
  Rocket,
} from "lucide-react";

const tracks = [
  {
    icon: MessageSquareText,
    title: "Just curious?",
    body: "Try the chat above and ask about any security situation — work or personal. The AI will explain in plain English what to do.",
    cta: "Ask the AI",
    href: "#try",
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Lightbulb,
    title: "Run a business?",
    body: "See how the AI defender could fit your industry. Pick the example closest to you — banking, healthcare, manufacturing, and more.",
    cta: "Browse examples",
    href: "#use-cases",
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    icon: Rocket,
    title: "Ready to deploy?",
    body: "We help you spin up your own private AI defender, trained on your team's playbook and running in your own cloud. Get in touch.",
    cta: "Talk to us",
    href: "mailto:hello@cyberselfplay.ai",
    color: "from-emerald-400 to-cyan-500",
  },
];

const steps = [
  { n: "1", title: "Tell us about your setup", body: "A short call so we understand your industry, size, and what worries you most." },
  { n: "2", title: "We build your virtual office", body: "A safe simulation that looks like your real network — no real data ever touched." },
  { n: "3", title: "The AI trains 24/7", body: "Hacker and defender battle in your simulation, the defender keeps getting better." },
  { n: "4", title: "You get a ready helper", body: "Plug it into your team as an always-on co-pilot during real incidents." },
];

export default function GetStarted() {
  return (
    <section id="start" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-blue-600/15 blur-[160px] rounded-full" />

      <div className="mx-auto max-w-7xl px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-emerald-300">
            Get started
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Three ways to <span className="text-gradient-cyber">try CyberSelfPlay</span>{" "}
            today.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            You don't need to be a security expert to start. Pick whichever
            option fits where you are right now.
          </p>
        </motion.div>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {tracks.map((t, i) => (
            <motion.a
              key={t.title}
              href={t.href}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative glass rounded-2xl p-6 hover:border-white/30 transition-all hover:-translate-y-1 flex flex-col"
            >
              <div
                className={`absolute -inset-px rounded-2xl bg-gradient-to-br ${t.color} opacity-0 group-hover:opacity-30 blur-md transition-opacity -z-10`}
              />
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${t.color} self-start`}>
                <t.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold text-white">{t.title}</h3>
              <p className="mt-3 text-white/65 leading-relaxed flex-1">{t.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-cyan-300 group-hover:text-white transition font-medium">
                {t.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 glass-strong rounded-3xl p-8 md:p-10"
        >
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <h3 className="text-2xl font-semibold text-white">
                Want it for your business?
              </h3>
              <p className="mt-3 text-white/65 leading-relaxed">
                Here's the simple journey from a quick chat to having your own
                always-on AI defender.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="mailto:hello@cyberselfplay.ai"
                  className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-white overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500" />
                  <span className="absolute inset-0 bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Mail className="relative w-4 h-4" />
                  <span className="relative">Get in touch</span>
                </a>
                <a
                  href="#try"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-medium text-white/85 border border-white/15 hover:border-white/40 hover:bg-white/5 transition"
                >
                  <Play className="w-4 h-4" />
                  Try the demo first
                </a>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ol className="space-y-3">
                {steps.map((s, i) => (
                  <motion.li
                    key={s.n}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/30 to-violet-500/30 border border-white/15 flex items-center justify-center font-semibold text-white">
                      {s.n}
                    </div>
                    <div className="flex-1">
                      <div className="text-base font-semibold text-white">{s.title}</div>
                      <div className="mt-0.5 text-[13.5px] text-white/65 leading-relaxed">
                        {s.body}
                      </div>
                    </div>
                    <ChevronRight className="hidden sm:block w-4 h-4 text-white/30 mt-3" />
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
