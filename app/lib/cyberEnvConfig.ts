/**
 * Public Hugging Face Space URL for the CyberSelfPlay OpenEnv server.
 * @see https://harshitshri026-cyberselfplay-env.hf.space/docs
 */

const DEFAULT_BASE = "https://harshitshri026-cyberselfplay-env.hf.space";

export function getCyberEnvBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_CYBER_ENV_URL?.trim() ||
    process.env.NEXT_PUBLIC_HF_SPACE_URL?.trim() ||
    "";
  if (!raw) return DEFAULT_BASE;
  try {
    const u = new URL(raw);
    // Normalize huggingface.co/spaces/... → direct hf.space host when possible
    if (u.hostname === "huggingface.co" && u.pathname.startsWith("/spaces/")) {
      const parts = u.pathname.replace(/^\/spaces\//, "").split("/").filter(Boolean);
      if (parts.length >= 2) {
        return `https://${parts[0]}-${parts[1]}.hf.space`.replace(/\/$/, "");
      }
    }
    return `${u.origin}`.replace(/\/$/, "");
  } catch {
    return DEFAULT_BASE;
  }
}

export function getCyberEnvWsUrl(): string {
  const base = getCyberEnvBaseUrl();
  const u = new URL(base);
  u.protocol = u.protocol === "https:" ? "wss:" : "ws:";
  u.pathname = "/ws";
  u.search = "";
  u.hash = "";
  return u.toString();
}
