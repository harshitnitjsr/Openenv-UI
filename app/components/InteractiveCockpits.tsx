"use client";

import {
  BookOpen,
  Info,
  Loader2,
  Play,
  RefreshCw,
  Shield,
  Swords,
  Wrench,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { getCyberEnvBaseUrl, getCyberEnvWsUrl } from "../lib/cyberEnvConfig";
import { hostsFromObservation } from "../lib/hostHints";
import {
  OpenEnvWebSocketSession,
  type ObservationPacket,
} from "../lib/openEnvSession";
import {
  blueReplyToRedMove,
  redReplyToBlueMove,
} from "../lib/scriptedOpponent";
import NetworkGraph from "./NetworkGraph";

type EnvInfo = {
  name?: string;
  blue_tools: string[];
  red_tools: string[];
  scenarios: string[];
  valid_actors?: string[];
  descriptions?: Record<string, string>;
};

function useEnvInfo() {
  const [info, setInfo] = useState<EnvInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    fetch("/hf-cyber-env/info")
      .then((r) => {
        if (!r.ok) throw new Error(`info ${r.status}`);
        return r.json();
      })
      .then((d) => setInfo(d))
      .catch((e) =>
        setErr(e instanceof Error ? e.message : "Failed to load /info")
      );
  }, []);
  return { info, err };
}

type CockpitMode = "blue" | "red";

export default function InteractiveCockpits() {
  const { info, err: infoErr } = useEnvInfo();
  const [mode, setMode] = useState<CockpitMode>("blue");
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [blueObs, setBlueObs] = useState<ObservationPacket | null>(null);
  const [redObs, setRedObs] = useState<ObservationPacket | null>(null);
  const [lastHumanHost, setLastHumanHost] = useState<string | undefined>();
  const [cumulative, setCumulative] = useState({ red: 0, blue: 0 });
  const [session, setSession] = useState<OpenEnvWebSocketSession | null>(null);

  const playerObs = mode === "blue" ? blueObs : redObs;

  const wsUrl = useMemo(() => getCyberEnvWsUrl(), []);
  const httpBase = useMemo(() => getCyberEnvBaseUrl(), []);

  const pushLog = useCallback((line: string) => {
    setLog((L) => [...L.slice(-80), line]);
  }, []);

  const ensureSession = useCallback(() => {
    let s = session;
    if (!s) {
      s = new OpenEnvWebSocketSession(wsUrl);
      setSession(s);
    }
    return s;
  }, [session, wsUrl]);

  const resetEpisode = useCallback(async () => {
    setBusy(true);
    setLog([]);
    setLastHumanHost(undefined);
    setCumulative({ red: 0, blue: 0 });
    setBlueObs(null);
    setRedObs(null);
    try {
      session?.close();
      const s = new OpenEnvWebSocketSession(wsUrl);
      setSession(s);
      const pack = await s.reset({});
      setBlueObs(pack);
      pushLog(
        `[env] New episode · WS ${wsUrl.slice(0, 48)}… · t=${pack.observation.public_state.time_step ?? 0}`
      );
    } catch (e) {
      pushLog(
        `[error] ${e instanceof Error ? e.message : "reset failed"} — check NEXT_PUBLIC_CYBER_ENV_URL and HF Space /ws`
      );
    } finally {
      setBusy(false);
    }
  }, [pushLog, session, wsUrl]);

  useEffect(() => {
    return () => session?.close();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tools = mode === "blue" ? info?.blue_tools ?? [] : info?.red_tools ?? [];

  const hostOptions = useMemo(() => {
    if (!playerObs) return ["host-00", "host-01"];
    return hostsFromObservation(playerObs, mode);
  }, [playerObs, mode]);

  const recordObs = (pack: ObservationPacket) => {
    const a = pack.observation.actor;
    if (a === "blue") setBlueObs(pack);
    else if (a === "red") setRedObs(pack);
  };

  const onHumanStep = async (tool: string, target: string, params: Record<string, unknown>) => {
    if (!tool || busy) return;
    setBusy(true);
    setLastHumanHost(target || undefined);
    try {
      const s = ensureSession();
      if (!blueObs && !redObs) {
        const p0 = await s.reset({});
        setBlueObs(p0);
        pushLog(`[env] auto-reset (no episode yet)`);
      }
      const humanActor = mode;
      const action: Record<string, unknown> = {
        actor: humanActor,
        tool_name: tool,
        target: target || "host-00",
        params,
        rationale: "",
      };
      const pack = await s.step(action);
      recordObs(pack);
      setCumulative((c) => ({
        ...c,
        [humanActor]: c[humanActor] + (Number(pack.reward) || 0),
      }));
      pushLog(
        `[${humanActor}] ${tool} ${target ? `@${target}` : ""} → reward ${pack.reward ?? 0}`
      );

      if (pack.done) {
        pushLog(`[env] Episode done.`);
        setBusy(false);
        return;
      }

      const opp = humanActor === "blue" ? "red" : "blue";
      const oppAction =
        opp === "red"
          ? redReplyToBlueMove(redObs)
          : blueReplyToRedMove(
              blueObs ?? {
                observation: {
                  actor: "blue",
                  public_state: {},
                  telemetry: [],
                  incident_summary: {},
                },
                reward: 0,
                done: false,
              }
            );
      const pack2 = await s.step(oppAction);
      recordObs(pack2);
      setCumulative((c) => ({
        ...c,
        [opp]: c[opp] + (Number(pack2.reward) || 0),
      }));
      pushLog(
        `[${opp}] (auto) ${String(oppAction.tool_name)} → reward ${pack2.reward ?? 0}`
      );
      if (pack2.done) pushLog(`[env] Episode done.`);
    } catch (e) {
      pushLog(`[error] ${e instanceof Error ? e.message : "step failed"}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="cockpits" className="relative py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="glass-strong rounded-2xl border border-white/10 p-5 mb-8 space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Info className="w-5 h-5 text-cyan-300 shrink-0" />
            <h2 className="text-lg font-semibold tracking-tight">
              How it works · how to play · live Space info
            </h2>
          </div>

          <p className="text-[13px] text-white/60 leading-relaxed border-b border-white/10 pb-4">
            <strong className="text-violet-200/95">Team Neuron</strong> — CyberSelfPlay cockpit for the{" "}
            <strong className="text-white/85">OpenEnv Hackathon</strong>
            {" "}(Meta&apos;s{" "}
            <a
              href="https://github.com/facebookresearch/openenv"
              target="_blank"
              rel="noreferrer"
              className="text-cyan-300 hover:underline"
            >
              OpenEnv
            </a>{" "}
           
          </p>

          <div className="grid lg:grid-cols-3 gap-6 text-sm">
            <div className="space-y-3 text-white/75 leading-relaxed">
              <p className="text-white/90 font-medium text-xs uppercase tracking-wider">
                Flow
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[13px]">
                <li>
                  <strong className="text-white/90">New episode</strong> opens a
                  persistent{" "}
                  <code className="text-cyan-200/90 text-[12px]">WebSocket</code>{" "}
                  to{" "}
                  <code className="text-cyan-200/90 text-[11px] break-all">
                    {wsUrl}
                  </code>{" "}
                  (OpenEnv <code className="text-white/80">/ws</code> on your
                  Hugging Face Space). Episode state lives on the server, not in
                  this browser tab beyond the open socket.
                </li>
                <li>
                  Each <strong className="text-white/90">Execute</strong> sends
                  a real{" "}
                  <code className="text-white/80 text-[12px]">step</code> with
                  your <code className="text-white/80">CyberAction</code>{" "}
                  (actor, tool, target, params).{" "}
                  <strong className="text-white/90">Rewards</strong>,{" "}
                  <strong className="text-white/90">observations</strong>, and{" "}
                  <strong className="text-white/90">done</strong> are computed by{" "}
                  <code className="text-white/80">CyberSelfPlayEnvironment</code>{" "}
                  in the Space.
                </li>
                <li>
                  The <strong className="text-white/90">auto opponent</strong> is
                  a policy in this page (heuristics + randomness).
                  It only <em>chooses</em> the next Red/Blue action; the
                  environment still runs that action on the same remote session.
                </li>
                <li>
                  Plain HTTP{" "}
                  <code className="text-white/80 text-[12px]">POST /step</code> on
                  the Space creates a <em>new</em> env per request (not
                  stateful). This UI uses{" "}
                  <code className="text-white/80">/ws</code> so turns chain
                  correctly.
                </li>
                <li>
                  Tool names and scenarios below come from{" "}
                  <code className="text-white/80 text-[12px]">GET /info</code>,
                  loaded via same-origin{" "}
                  <code className="text-white/80 text-[12px]">
                    /hf-cyber-env/info
                  </code>{" "}
                  (rewrite to the Space).
                </li>
              </ol>
            </div>

            <div className="space-y-3 text-white/75 leading-relaxed rounded-xl bg-black/20 border border-white/10 p-4 lg:border lg:bg-black/25">
              <p className="text-white/90 font-medium text-xs uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5 text-violet-300" />
                How to play
              </p>
              <ol className="list-decimal list-inside space-y-2 text-[13px]">
                <li>
                  Press <strong className="text-white/90">New episode</strong> to
                  open a live session on the Hugging Face Space (wait if the Space
                  is waking up).
                </li>
                <li>
                  Choose <strong className="text-cyan-200/90">SOC · Play as Blue</strong>{" "}
                  (defender) or <strong className="text-rose-200/90">Red Cockpit</strong>{" "}
                  (attacker). You only control that side; the other side moves right
                  after each of your steps (scripted opponent in this UI).
                </li>
                <li>
                  Pick a <strong className="text-white/90">tool</strong> and{" "}
                  <strong className="text-white/90">target host</strong>. For Blue{" "}
                  <code className="text-white/80 text-[11px]">execute_instruction</code>
                  , set <strong className="text-white/90">params.required_tool</strong>{" "}
                  to match the current playbook step.
                </li>
                <li>
                  Click <strong className="text-white/90">Execute + auto opponent</strong>
                  . Watch the <strong className="text-white/90">Transcript</strong>{" "}
                  and <strong className="text-white/90">Scoreboard</strong>; repeat
                  until the episode ends.
                </li>
                <li>
                  The <strong className="text-white/90">host map</strong> is a hint
                  from alerts and recon — Blue does not see the full hidden state
                  (partially observable game).
                </li>
              </ol>
            </div>

            <div className="rounded-xl bg-black/25 border border-white/10 p-4 space-y-3">
              <p className="text-white/90 font-medium text-xs uppercase tracking-wider">
                From Space <code className="text-cyan-200/90">/info</code>
              </p>
              {infoErr ? (
                <p className="text-amber-200 text-[13px]">
                  Could not load: {infoErr}
                </p>
              ) : !info ? (
                <p className="text-white/50 text-[13px]">Loading…</p>
              ) : (
                <>
                  <div className="text-[13px] space-y-1">
                    <div>
                      <span className="text-white/45">name</span>{" "}
                      <span className="text-white font-mono">
                        {info.name ?? "—"}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/45">scenarios</span>{" "}
                      <span className="text-white">
                        {(info.scenarios ?? []).join(", ") || "—"}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/45">actors</span>{" "}
                      <span className="text-white">
                        {(info.valid_actors ?? ["red", "blue"]).join(", ")}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/45">Blue tools</span>{" "}
                      <span className="text-white">
                        {info.blue_tools?.length ?? 0}
                      </span>
                      <span className="text-white/40"> · </span>
                      <span className="text-white/45">Red tools</span>{" "}
                      <span className="text-white">
                        {info.red_tools?.length ?? 0}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={`${httpBase}/docs`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] text-cyan-300 hover:underline"
                    >
                      Swagger /docs
                    </a>
                    <a
                      href={`${httpBase}/info`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] text-cyan-300 hover:underline"
                    >
                      Raw /info
                    </a>
                    <a
                      href={httpBase}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[12px] text-cyan-300 hover:underline"
                    >
                      Space root
                    </a>
                  </div>
                  <details className="text-[12px] text-white/65 group">
                    <summary className="cursor-pointer text-cyan-200/80 hover:text-cyan-200">
                      Tool lists
                    </summary>
                    <div className="mt-2 max-h-40 overflow-y-auto font-mono text-[11px] space-y-2 border-t border-white/10 pt-2">
                      <div>
                        <span className="text-cyan-300/80">blue</span>{" "}
                        {(info.blue_tools ?? []).join(", ")}
                      </div>
                      <div>
                        <span className="text-rose-300/80">red</span>{" "}
                        {(info.red_tools ?? []).join(", ")}
                      </div>
                    </div>
                  </details>
                </>
              )}
            </div>
          </div>

          <p className="text-center text-[11px] text-white/40 pt-2 border-t border-white/10">
            Team Neuron · OpenEnv Hackathon · CyberSelfPlay
          </p>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <h1 className="text-2xl font-semibold tracking-tight text-white">
            Play <span className="text-gradient-cyber">Blue</span> or{" "}
            <span className="text-rose-300">Red</span>
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMode("blue")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm border transition ${
              mode === "blue"
                ? "bg-cyan-500/20 border-cyan-400/50 text-white"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            <Shield className="w-4 h-4" /> SOC · Play as Blue
          </button>
          <button
            type="button"
            onClick={() => setMode("red")}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm border transition ${
              mode === "red"
                ? "bg-rose-500/20 border-rose-400/50 text-white"
                : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10"
            }`}
          >
            <Swords className="w-4 h-4" /> Red Cockpit
          </button>
          <button
            type="button"
            onClick={resetEpisode}
            disabled={busy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm bg-white/5 border border-white/10 hover:bg-white/10 text-white disabled:opacity-50"
          >
            {busy ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
            New episode
          </button>
        </div>

        <div className="mt-8 grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-4">
            <div className="glass rounded-2xl p-5">
              <div className="text-[11px] uppercase tracking-wider text-white/45 mb-3">
                Scoreboard (session)
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl bg-cyan-500/10 border border-cyan-400/20 p-3">
                  <div className="text-cyan-300 text-xs">Blue Σ reward</div>
                  <div className="text-2xl font-semibold text-white tabular-nums">
                    {cumulative.blue.toFixed(2)}
                  </div>
                </div>
                <div className="rounded-xl bg-rose-500/10 border border-rose-400/20 p-3">
                  <div className="text-rose-300 text-xs">Red Σ reward</div>
                  <div className="text-2xl font-semibold text-white tabular-nums">
                    {cumulative.red.toFixed(2)}
                  </div>
                </div>
              </div>
              <Gauges obs={playerObs} />
            </div>
            <ToolPanel
              mode={mode}
              tools={tools}
              hostOptions={hostOptions}
              busy={busy}
              onAct={onHumanStep}
            />
          </div>
          <div className="lg:col-span-4">
            <NetworkGraph
              obs={playerObs}
              side={mode}
              lastActionHost={lastHumanHost}
            />
          </div>
          <div className="lg:col-span-4">
            <div className="glass-strong rounded-2xl overflow-hidden h-full min-h-[420px] flex flex-col">
              <div className="px-4 py-2 border-b border-white/10 text-[11px] uppercase tracking-wider text-white/50 flex items-center gap-2">
                <Play className="w-3.5 h-3.5" /> Transcript
              </div>
              <div className="flex-1 overflow-y-auto p-3 font-mono text-[12px] leading-relaxed bg-[#04060d] max-h-[480px]">
                {log.length === 0 ? (
                  <span className="text-white/40">
                    Click &quot;New episode&quot; to open a WebSocket to the Space,
                    then pick a tool.
                  </span>
                ) : (
                  log.map((line, i) => (
                    <div key={i} className="text-white/80 py-0.5">
                      {line}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Gauges({ obs }: { obs: ObservationPacket | null }) {
  const ps = obs?.observation.public_state ?? {};
  const bi = ps.business_impact as
    | { downtime?: number; data_exfil_estimate_gb?: number }
    | undefined;
  const ip = ps.instruction_progress as
    | { completed?: number; total?: number; violated?: number }
    | undefined;
  const t = Number(ps.time_step ?? 0);
  const dCount = Array.isArray(ps.detections) ? ps.detections.length : 0;
  const knownIncidents = Number(ps.known_incident_count ?? 0);
  // Heuristic only: real MTTD isn't in the env. We show a step index once Blue's
  // partial view shows alerts and/or known incidents. The snapshot updates on
  // Blue steps only — after an auto-Red step, gauges can lag until you act again.
  const mttd =
    t > 0 && (dCount > 0 || knownIncidents > 0)
      ? Math.max(1, t)
      : null;
  const mttr = bi?.downtime != null ? bi.downtime + t * 0.1 : null;
  const rho =
    ip && ip.total
      ? Math.round(((ip.completed ?? 0) / ip.total) * 100)
      : null;

  return (
    <div className="mt-4 grid grid-cols-2 gap-2 text-[11px]">
      <Gauge label="MTTD-ish" value={mttd != null ? `~${mttd} steps` : "—"} />
      <Gauge label="MTTR-ish" value={mttr != null ? `~${mttr.toFixed(1)}` : "—"} />
      <Gauge
        label="ρ_inst"
        value={rho != null ? `${rho}% done` : "—"}
      />
      <Gauge
        label="Business"
        value={
          bi
            ? `down ${bi.downtime ?? 0} · exfil ${(bi.data_exfil_estimate_gb ?? 0).toFixed(1)} GB`
            : "—"
        }
      />
    </div>
  );
}

function Gauge({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5">
      <div className="text-white/45 uppercase tracking-wider text-[10px]">
        {label}
      </div>
      <div className="mt-1 text-white/90">{value}</div>
    </div>
  );
}

function ToolPanel({
  mode,
  tools,
  hostOptions,
  busy,
  onAct,
}: {
  mode: CockpitMode;
  tools: string[];
  hostOptions: string[];
  busy: boolean;
  onAct: (tool: string, target: string, params: Record<string, unknown>) => void;
}) {
  const [tool, setTool] = useState("");
  const [target, setTarget] = useState("");
  const [execTool, setExecTool] = useState("triage_alerts");

  useEffect(() => {
    if (tools.length && !tools.includes(tool)) setTool(tools[0]!);
  }, [tools, tool]);

  return (
    <div className="glass rounded-2xl p-5 space-y-4">
      <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
        <Wrench className="w-4 h-4 text-cyan-300" />
        {mode === "blue" ? "Blue tool" : "Red tool"}
      </div>
      <select
        value={tool}
        onChange={(e) => setTool(e.target.value)}
        className="w-full rounded-lg bg-[#0a0f1f] border border-white/15 text-white text-sm px-3 py-2 outline-none focus:border-cyan-400/50"
      >
        {tools.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <div>
        <label className="text-[11px] uppercase tracking-wider text-white/45">
          Target host / asset
        </label>
        <select
          value={target || hostOptions[0] || ""}
          onChange={(e) => setTarget(e.target.value)}
          className="mt-1 w-full rounded-lg bg-[#0a0f1f] border border-white/15 text-white text-sm px-3 py-2 outline-none focus:border-cyan-400/50"
        >
          {hostOptions.map((h) => (
            <option key={h} value={h}>
              {h}
            </option>
          ))}
        </select>
      </div>
      {tool === "execute_instruction" && mode === "blue" && (
        <div>
          <label className="text-[11px] uppercase tracking-wider text-white/45">
            params.required_tool (playbook)
          </label>
          <input
            value={execTool}
            onChange={(e) => setExecTool(e.target.value)}
            className="mt-1 w-full rounded-lg bg-[#0a0f1f] border border-white/15 text-white text-sm px-3 py-2 outline-none focus:border-cyan-400/50"
            placeholder="triage_alerts"
          />
        </div>
      )}
      <button
        type="button"
        disabled={busy || !tool}
        onClick={() =>
          onAct(
            tool,
            target || hostOptions[0] || "host-00",
            tool === "execute_instruction" && mode === "blue"
              ? { required_tool: execTool }
              : {}
          )
        }
        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white text-sm font-medium disabled:opacity-50"
      >
        {busy ? "Running…" : "Execute + auto opponent"}
      </button>
    </div>
  );
}
