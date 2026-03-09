import { startGateway } from "./gateway/server.js";

async function main() {
  await startGateway();
}

main().catch((err) => {
  console.error("[myclaw] Fatal error:", err);
  process.exit(1);
});

