import { arcadeError, arcadeJson, arcadeOptions, getArcadeOrigin } from "@/arcade/http";
import { ARCADE_ENGINE_VERSION, arcadeGames } from "@/arcade/types";
import { isDatabaseConfigured } from "@/db/client";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export function OPTIONS(request: Request) {
  return arcadeOptions(request);
}

export async function GET(request: Request) {
  let origin = "https://compute-arcade.vercel.app";
  try {
    origin = getArcadeOrigin(request);
    return arcadeJson(origin, {
      chain: {
        chainId: 421614,
        contractAddress: process.env.ARCADE_STYLUS_CONTRACT ?? null,
        explorer: "https://sepolia.arbiscan.io",
        network: "Arbitrum Sepolia",
        status: process.env.ARCADE_STYLUS_CONTRACT ? "testnet" : "planned",
      },
      database: isDatabaseConfigured() ? "connected" : "unavailable",
      engineVersion: ARCADE_ENGINE_VERSION,
      games: arcadeGames,
      ok: true,
    });
  } catch (error) {
    return arcadeError(origin, error);
  }
}
