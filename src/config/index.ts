export interface MyclawConfig {
  port: number;
}

export function loadConfig(): MyclawConfig {
  const port = Number(process.env.MYCLAW_PORT ?? "18789");

  return {
    port: Number.isFinite(port) && port > 0 ? port : 18789,
  };
}

