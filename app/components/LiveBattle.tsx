"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Shield, Swords } from "lucide-react";

type LogEntry = {
  side: "red" | "blue" | "env";
  msg: string;
  reward?: number;
};

const SCRIPT: LogEntry[] = [
  { side: "env",  msg: "Match starting · simulated office of about 100 computers · 30-minute drill" },
  { side: "red",  msg: "Sent a phishing email to Alice in Finance — she opened it and got infected", reward: +1.2 },
  { side: "blue", msg: "Step 1: rotated all admin passwords as a precaution",                       reward: +0.4 },
  { side: "red",  msg: "Stole Alice's saved password from her infected computer",                   reward: +1.0 },
  { side: "blue", msg: "Step 2: turned on extra monitoring on Finance computers — caught the theft", reward: +0.9 },
  { side: "env",  msg: "Defender spotted the attack early. Attacker score takes a hit." },
  { side: "red",  msg: "Tried to jump from Alice's laptop to the database — blocked",                reward: -0.5 },
  { side: "blue", msg: "Step 3: isolated Alice's laptop from the network — attack contained",        reward: +0.7 },
  { side: "env",  msg: "Recovery plan 18% complete. Defender on track." },
  { side: "red",  msg: "Tried a different angle: planted bad code in the company's internal tools",  reward: +0.8 },
  { side: "blue", msg: "Step 4: scanned all internal software for tampering — found it",             reward: +0.6 },
  { side: "blue", msg: "Step 5: removed the bad code before any data could be stolen",               reward: +1.1 },
  { side: "env",  msg: "Halftime check · Spotted in 4 minutes · Contained in 7 · 34% of plan done" },
  { side: "red",  msg: "Tried to delete the backup files to slow recovery",                          reward: +0.6 },
  { side: "blue", msg: "Step 6: restored database from a clean backup that the attacker missed",     reward: +0.8 },
  { side: "env",  msg: "Match complete — defender wins. Picking a tougher attacker for next round." },
];

export default function LiveBattle() {
  const [running, setRunning] = useState(true);
  const [idx, setIdx] = useState(0);
  const [redR, setRedR] = useState(0);
  const [blueR, setBlueR] = useState(0);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setIdx((i) => (i + 1) % (SCRIPT.length + 1));
    }, 1400);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    if (idx === 0) {
      setRedR(0);
      setBlueR(0);
      setStep(0);
      return;
    }
    const e = SCRIPT[(idx - 1) % SCRIPT.length];
    if (e?.reward != null) {
      if (e.side === "red") setRedR((r) => +(r + e.reward!).toFixed(2));
      if (e.side === "blue") setBlueR((r) => +(r + e.reward!).toFixed(2));
    }
    setStep(idx);
  }, [idx]);

  const visible = SCRIPT.slice(0, idx);

  const reset = () => {
    setIdx(0);
    setRedR(0);
    setBlueR(0);
    setStep(0);
  };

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
          <span className="text-xs uppercase tracking-[0.22em] text-cyan-300">
            Watch a real match
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            See the AI defender <span className="text-gradient-cyber">in action</span>.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            Here's a play-by-play of one practice match. The hacker (red) tries
            different attacks. The defender (blue) follows its checklist and
            blocks them. The score updates as it goes.
          </p>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-12 gap-6">
          {/* Score panels */}
          <div className="lg:col-span-4 space-y-4">
            <ScorePanel
              icon={Swords}
              title="Hacker"
              color="from-rose-500 to-red-600"
              reward={redR}
              caption="Earns points for breaking in, staying hidden, and stealing data."
              accent="text-rose-300"
            />
            <ScorePanel
              icon={Shield}
              title="Defender"
              color="from-cyan-400 to-blue-500"
              reward={blueR}
              caption="Earns points for spotting attacks, containing them, and finishing the recovery plan."
              accent="text-cyan-300"
            />
            <div className="glass rounded-2xl p-4">
              <div className="text-[11px] uppercase tracking-wider text-white/50">
                Match status
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <Telem k="Move" v={`${step} / ${SCRIPT.length}`} />
                <Telem k="Plan done" v={`${Math.round(Math.min(1, step / SCRIPT.length) * 100)}%`} />
                <Telem k="Mistakes" v="0" />
                <Telem k="Difficulty" v="Medium" />
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => setRunning((r) => !r)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-white"
                >
                  {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {running ? "Pause" : "Play"}
                </button>
                <button
                  onClick={reset}
                  className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Console */}
          <div className="lg:col-span-8">
            <div className="glass-strong rounded-2xl overflow-hidden h-full">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="text-[11px] uppercase tracking-wider text-white/50">
                  Practice match · play-by-play
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                  <span className="relative flex w-1.5 h-1.5">
                    <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
                    <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </span>
                  live
                </div>
              </div>
              <div className="p-4 font-mono text-[13px] leading-relaxed h-[420px] overflow-y-auto bg-[#04060d]">
                {visible.map((e, i) => (
                  <motion.div
                    key={`${i}-${e.msg}`}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-3 py-1"
                  >
                    <span className="text-white/35 select-none">{String(i + 1).padStart(2, "0")}</span>
                    <Tag side={e.side} />
                    <span
                      className={
                        e.side === "red"
                          ? "text-rose-200"
                          : e.side === "blue"
                          ? "text-cyan-200"
                          : "text-white/65"
                      }
                    >
                      {e.msg}
                      {e.reward != null && (
                        <span
                          className={`ml-2 px-1.5 py-0.5 rounded text-[11px] ${
                            e.reward > 0 ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"
                          }`}
                        >
                          {e.reward > 0 ? "+" : ""}
                          {e.reward.toFixed(2)}
                        </span>
                      )}
                    </span>
                  </motion.div>
                ))}
                <span className="inline-block w-2 h-4 align-middle bg-cyan-300 animate-[blink_1.1s_steps(1)_infinite]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ScorePanel({
  icon: Icon,
  title,
  color,
  reward,
  caption,
  accent,
}: {
  icon: typeof Shield;
  title: string;
  color: string;
  reward: number;
  caption: string;
  accent: string;
}) {
  return (
    <div className="glass rounded-2xl p-5 relative overflow-hidden">
      <div className={`absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br ${color} opacity-25 blur-3xl rounded-full`} />
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-gradient-to-br ${color}`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <div className="text-sm font-semibold text-white">{title}</div>
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className={`text-3xl font-semibold ${accent} tabular-nums`}>
          {reward >= 0 ? "+" : ""}
          {reward.toFixed(2)}
        </span>
        <span className="text-xs text-white/45">cumulative reward</span>
      </div>
      <p className="mt-3 text-[11.5px] text-white/55 font-mono leading-relaxed">{caption}</p>
    </div>
  );
}

function Telem({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
      <div className="text-[10.5px] uppercase tracking-wider text-white/45">{k}</div>
      <div className="mt-1 font-mono text-white">{v}</div>
    </div>
  );
}

function Tag({ side }: { side: LogEntry["side"] }) {
  const map = {
    red:  { bg: "bg-rose-500/15", txt: "text-rose-300", lbl: "HACK" },
    blue: { bg: "bg-cyan-500/15", txt: "text-cyan-300", lbl: "DEF " },
    env:  { bg: "bg-violet-500/15", txt: "text-violet-300", lbl: "REF " },
  } as const;
  const m = map[side];
  return (
    <span className={`px-1.5 rounded ${m.bg} ${m.txt} text-[11px] font-semibold tracking-wider`}>
      {m.lbl}
    </span>
  );
}
