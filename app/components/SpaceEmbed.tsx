"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Maximize2, Server } from "lucide-react";
import { useEffect, useState } from "react";

const FALLBACK_URL = "https://huggingface.co/spaces/yourname/cyber-selfplay";

export default function SpaceEmbed() {
  const [spaceUrl, setSpaceUrl] = useState<string>(FALLBACK_URL);
  const [isPlaceholder, setIsPlaceholder] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const fromPublic =
      process.env.NEXT_PUBLIC_HF_SPACE_URL?.trim() ||
      process.env.NEXT_PUBLIC_HF_SPACE?.trim();
    if (fromPublic && fromPublic.length > 0) {
      setSpaceUrl(fromPublic);
      setIsPlaceholder(fromPublic === FALLBACK_URL);
    } else {
      setSpaceUrl(FALLBACK_URL);
      setIsPlaceholder(true);
    }
  }, []);

  const embedUrl = spaceUrl.replace(
    /^https:\/\/huggingface\.co\/spaces\//,
    "https://"
  ).replace("/", "-").includes("//")
    ? spaceUrl
    : (() => {
        // Convert https://huggingface.co/spaces/<user>/<name>
        // → https://<user>-<name>.hf.space
        const m = spaceUrl.match(
          /^https:\/\/huggingface\.co\/spaces\/([^/]+)\/([^/?#]+)/
        );
        if (m) return `https://${m[1]}-${m[2]}.hf.space`;
        return spaceUrl;
      })();

  return (
    <section id="space" className="relative py-28 overflow-hidden">
      <div className="absolute -top-32 right-1/3 w-[600px] h-[400px] bg-fuchsia-500/15 blur-[160px] rounded-full" />
      <div className="absolute -bottom-32 left-1/3 w-[600px] h-[400px] bg-blue-500/15 blur-[160px] rounded-full" />

      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-pink-300">
            See it live
          </span>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tight text-white">
            The full <span className="text-gradient">training gym</span>,
            running right here.
          </h2>
          <p className="mt-5 text-white/70 text-lg leading-relaxed">
            Below is the actual CyberSelfPlay system, embedded live. You can
            watch the AI train, peek at past matches, and download reports —
            no install needed.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-12 glass-strong rounded-3xl overflow-hidden"
        >
          {/* Header bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.04] border border-white/10">
                <Server className="w-3 h-3 text-cyan-300" />
                <span className="text-[12px] text-white/65 font-mono truncate max-w-[420px]">
                  {embedUrl}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setReloadKey((k) => k + 1)}
                className="text-[12px] text-white/60 hover:text-white px-2.5 py-1 rounded-md hover:bg-white/5"
              >
                reload
              </button>
              <a
                href={spaceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] text-white/70 hover:text-white px-2.5 py-1 rounded-md border border-white/10 hover:border-white/30"
              >
                <Maximize2 className="w-3 h-3" />
                Open Space
              </a>
            </div>
          </div>

          {/* Iframe / placeholder */}
          {isPlaceholder ? (
            <div className="relative h-[640px] flex flex-col items-center justify-center px-8 text-center bg-[#04060d]">
              <div className="absolute inset-0 cyber-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]" />
              <div className="relative">
                <div className="relative inline-block">
                  <span className="absolute inset-0 blur-2xl bg-gradient-to-br from-cyan-400 to-violet-500 opacity-50 rounded-full" />
                  <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0b1226] to-[#0a0f1f] border border-white/15 flex items-center justify-center">
                    <Server className="w-10 h-10 text-cyan-300" strokeWidth={1.4} />
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">
                  Space URL not configured
                </h3>
                <p className="mt-2 text-white/60 max-w-md mx-auto text-[14px] leading-relaxed">
                  Set{" "}
                  <span className="font-mono text-cyan-300">
                    NEXT_PUBLIC_HF_SPACE_URL
                  </span>{" "}
                  in your{" "}
                  <span className="font-mono text-cyan-300">.env.local</span> to your
                  Hugging Face Space (e.g.{" "}
                  <span className="font-mono">
                    https://huggingface.co/spaces/yourname/cyber-selfplay
                  </span>
                  ) and the live environment will appear here.
                </p>

                <div className="mt-6 grid sm:grid-cols-3 gap-2 max-w-2xl mx-auto text-left">
                  {[
                    { k: "Watch", v: "See live training matches" },
                    { k: "Review", v: "Replay any past match" },
                    { k: "Download", v: "Get reports and charts" },
                  ].map((e) => (
                    <div key={e.k} className="glass rounded-xl p-3">
                      <div className="text-[12px] text-cyan-300 font-medium">{e.k}</div>
                      <div className="text-[11.5px] text-white/55 mt-1">{e.v}</div>
                    </div>
                  ))}
                </div>

                <a
                  href="https://huggingface.co/new-space"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-cyan-300 hover:text-white text-sm group"
                >
                  Create your Space
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>
          ) : (
            <div className="relative bg-[#04060d]">
              <iframe
                key={reloadKey}
                src={embedUrl}
                className="w-full h-[640px] border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads allow-modals"
                title="CyberSelfPlay Space"
              />
            </div>
          )}

          {/* Footer */}
          <div className="px-5 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[12px] text-white/55">
            <span>Live demo · safe to explore</span>
            <a
              href={spaceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-white/75 hover:text-white"
            >
              Open in new tab
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
