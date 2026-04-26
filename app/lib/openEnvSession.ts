/**
 * OpenEnv WebSocket client — same protocol as Meta's openenv HTTPEnvServer.
 * @see openenv.core.env_server.http_server websocket_endpoint
 */

export type ObservationPacket = {
  observation: {
    actor: string;
    public_state: Record<string, unknown>;
    telemetry: unknown[];
    incident_summary: Record<string, unknown>;
  };
  reward: number | null;
  done: boolean;
};

type WsIncoming =
  | { type: "observation"; data: ObservationPacket }
  | { type: "error"; data: { message?: string; code?: string; [k: string]: unknown } }
  | { type: "state"; data: Record<string, unknown> };

export class OpenEnvWebSocketSession {
  private ws: WebSocket | null = null;
  private queue: Array<(m: WsIncoming) => void> = [];
  private connectPromise: Promise<void> | null = null;

  constructor(private readonly wsUrl: string) {}

  connect(): Promise<void> {
    if (this.ws?.readyState === WebSocket.OPEN) return Promise.resolve();
    if (this.connectPromise) return this.connectPromise;

    this.connectPromise = new Promise((resolve, reject) => {
      let settled = false;
      const ws = new WebSocket(this.wsUrl);
      this.ws = ws;

      const done = (err?: Error) => {
        if (settled) return;
        settled = true;
        if (err) reject(err);
        else resolve();
        clearTimeout(tid);
      };

      const tid = setTimeout(() => {
        done(new Error("WebSocket connection timed out."));
        try {
          ws.close();
        } catch {
          /* ignore */
        }
      }, 15000);

      ws.onopen = () => done();
      ws.onerror = () => done(new Error("WebSocket failed to connect."));
      ws.onclose = () => {
        this.ws = null;
        this.connectPromise = null;
        const pending = this.queue.splice(0);
        for (const cb of pending) {
          cb({ type: "error", data: { message: "Connection closed." } });
        }
      };

      ws.onmessage = (ev) => {
        let msg: WsIncoming;
        try {
          msg = JSON.parse(ev.data as string) as WsIncoming;
        } catch {
          const cb = this.queue.shift();
          cb?.({
            type: "error",
            data: { message: "Invalid JSON from env server." },
          });
          return;
        }
        const cb = this.queue.shift();
        if (cb) cb(msg);
        else {
          /* unexpected */
        }
      };
    });

    return this.connectPromise;
  }

  private sendRaw(payload: object): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      throw new Error("WebSocket is not connected.");
    }
    this.ws.send(JSON.stringify(payload));
  }

  private waitNext(): Promise<WsIncoming> {
    return new Promise((resolve) => {
      this.queue.push(resolve);
    });
  }

  async reset(data: Record<string, unknown> = {}): Promise<ObservationPacket> {
    await this.connect();
    this.sendRaw({ type: "reset", data });
    const msg = await this.waitNext();
    if (msg.type === "error") {
      throw new Error(msg.data.message ?? "reset failed");
    }
    if (msg.type !== "observation") {
      throw new Error("Unexpected response to reset.");
    }
    return msg.data;
  }

  async step(action: Record<string, unknown>): Promise<ObservationPacket> {
    await this.connect();
    this.sendRaw({ type: "step", data: action });
    const msg = await this.waitNext();
    if (msg.type === "error") {
      throw new Error(msg.data.message ?? "step failed");
    }
    if (msg.type !== "observation") {
      throw new Error("Unexpected response to step.");
    }
    return msg.data;
  }

  close(): void {
    try {
      if (this.ws?.readyState === WebSocket.OPEN) {
        this.sendRaw({ type: "close" });
      }
    } catch {
      /* ignore */
    }
    try {
      this.ws?.close();
    } catch {
      /* ignore */
    }
    this.ws = null;
    this.connectPromise = null;
  }
}
