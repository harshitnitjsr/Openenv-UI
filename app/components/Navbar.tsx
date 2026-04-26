"use client";

import { Shield, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [{ label: "Cockpits", href: "#cockpits" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 pt-4">
        <div className="glass-strong rounded-2xl flex items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-cyan-400 to-violet-500 p-1.5 rounded-lg">
              <Shield className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <span className="font-semibold tracking-tight text-white">
              Cyber<span className="text-gradient-cyber">SelfPlay</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3.5 py-1.5 text-sm text-white/70 hover:text-white rounded-lg transition"
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden p-2 text-white/80 hover:text-white"
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden glass-strong rounded-2xl mt-2 p-3 flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2 text-sm text-white/80 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
