"use client";

import { Shield } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="absolute inset-0 blur-md bg-gradient-to-tr from-cyan-400 to-violet-500 rounded-lg opacity-70" />
                <div className="relative bg-gradient-to-tr from-cyan-400 to-violet-500 p-1.5 rounded-lg">
                  <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <span className="font-semibold tracking-tight text-white">
                Cyber<span className="text-gradient-cyber">SelfPlay</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-white/55 leading-relaxed max-w-sm">
              An AI security guard that learns by sparring against an AI hacker
              every minute of every day — so when real attacks come, it's ready.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 md:col-span-2">
            <Col
              title="Explore"
              links={[
                { label: "What it is", href: "#overview" },
                { label: "How it works", href: "#how" },
                { label: "Watch a match", href: "#how" },
                { label: "Try the AI", href: "#try" },
              ]}
            />
            <Col
              title="Get involved"
              links={[
                { label: "Where it helps", href: "#use-cases" },
                { label: "Live demo", href: "#space" },
                { label: "Get started", href: "#start" },
                { label: "Contact us", href: "mailto:hello@cyberselfplay.ai" },
              ]}
            />
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <div>
            © {new Date().getFullYear()} CyberSelfPlay · Smarter security, every day.
          </div>
          <div>Made with care for the people who keep us safe online.</div>
        </div>
      </div>
    </footer>
  );
}

function Col({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-white/45 mb-3">
        {title}
      </div>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="text-sm text-white/75 hover:text-white transition"
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
