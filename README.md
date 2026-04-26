# CyberSelfPlay — Web

A modern, animated, AI-style landing site for the
[CyberSelfPlay](../cyber_selfplay) project: an OpenEnv-compliant red-vs-blue
cyber-defense reinforcement-learning environment with PFSP self-play and
PSRO meta-learning.

This site is a Next.js 16 (App Router) application styled with Tailwind v4,
animated with Framer Motion, and connected to your fine-tuned Blue defender
model on Hugging Face via a server-side proxy.

---

## 1. Quick start

```bash
cd cyber-selfplay-web
cp .env.local.example .env.local        # fill in your HF values
npm install
npm run dev
```

Open <http://localhost:3000>.

---

## 2. Connect your fine-tuned Hugging Face model

The site has a **Talk to the Blue Defender** chat widget that calls a
server-side route at `app/api/agent/chat/route.ts`. The HF token never
reaches the browser.

### 2.1 Required env vars

Edit `.env.local`:

```bash
HF_TOKEN=hf_your_read_token_here          # https://huggingface.co/settings/tokens
HF_MODEL_ID=yourname/cyber-blue-sft       # your fine-tuned Blue model
NEXT_PUBLIC_HF_SPACE_URL=https://huggingface.co/spaces/yourname/cyber-selfplay
```

Optional:

```bash
HF_PROVIDER=hf-inference                  # or together, fireworks-ai, novita…
NEXT_PUBLIC_HF_MODEL_ID=yourname/cyber-blue-sft   # echo to UI
```

Restart `npm run dev` after changing env vars.

### 2.2 Verify the connection

```bash
curl http://localhost:3000/api/agent/chat
# { "ok": true, "modelId": "yourname/cyber-blue-sft", "configured": true, ... }
```

Then open the **Try Agent** section on the landing page and pick one of the
example incidents — or describe your own.

### 2.3 How the proxy works

`app/api/agent/chat/route.ts` uses
[`@huggingface/inference`](https://www.npmjs.com/package/@huggingface/inference)
and:

1. Prepends a CyberSelfPlay-aware system prompt so the model stays in the
   "Blue defender" role no matter what the user types.
2. Calls `client.chatCompletion({ model, messages, ... })`.
3. Returns `{ reply, modelId, provider, usage }`.

Errors return helpful hints (missing token, wrong model id, etc.) that the
chat widget surfaces inline.

---

## 3. Embed your Hugging Face Space

The **Hugging Face Space** section embeds your Space as an iframe. Set
`NEXT_PUBLIC_HF_SPACE_URL`. The component automatically converts a canonical
`https://huggingface.co/spaces/<user>/<name>` URL to the direct
`https://<user>-<name>.hf.space` embed URL.

If unset, the section shows a configuration hint instead of an iframe.

---

## 4. Project layout

```
cyber-selfplay-web/
├── app/
│   ├── api/
│   │   └── agent/
│   │       └── chat/route.ts        # Server-side HF proxy
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── ParticleField.tsx        # Canvas particle background
│   │   ├── Overview.tsx
│   │   ├── Workflow.tsx             # Interactive 7-step timeline
│   │   ├── Architecture.tsx
│   │   ├── LiveBattle.tsx           # Animated red-vs-blue console
│   │   ├── BlueAgentChat.tsx        # Live HF-powered chat widget
│   │   ├── MathSection.tsx
│   │   ├── Features.tsx
│   │   ├── UseCases.tsx             # 12 industry use cases
│   │   ├── SpaceEmbed.tsx           # HF Space iframe
│   │   ├── GetStarted.tsx
│   │   ├── Footer.tsx
│   │   └── BrandIcons.tsx           # Inline GitHub icon
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .env.local.example
├── next.config.ts
├── package.json
└── README.md
```

---

## 5. Build & deploy

```bash
npm run build      # production build
npm start          # serve the production build
```

The site is fully static-friendly except for the `/api/agent/chat` route,
which needs a Node.js runtime. Vercel, Cloudflare (Node compat), Render,
Fly.io, or a small VM all work fine.

When deploying, set the same env vars on the hosting platform's secrets
panel — never commit `.env.local`.

---

## 6. Customizing the system prompt

Edit `SYSTEM_PROMPT` in `app/api/agent/chat/route.ts`. The default prompt
asks the model to:

1. Classify the kill-chain stage (foothold / priv-esc / lateral / exfil).
2. Emit 3–6 ordered Blue actions in OpenEnv style.
3. Annotate each with POSG metric impact (MTTD, MTTR, ρ_inst, …).
4. Conclude with a one-line rationale.

This shape is exactly what the Blue policy emits during a CyberSelfPlay
rollout, so visitors see the agent "in character" out of the box.
