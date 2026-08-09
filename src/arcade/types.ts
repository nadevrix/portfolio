export const ARCADE_ENGINE_VERSION = "0.1.0";

export const arcadeGames = [
  "labyrinth",
  "raylab",
  "colony",
  "hashrush",
  "pixelforge",
] as const;

export type ArcadeGame = (typeof arcadeGames)[number];

export type ArcadeSubmission = {
  game: ArcadeGame;
  engineVersion: string;
  seed: string;
  score: number;
  resultFingerprint: string;
  proof: Record<string, unknown>;
};

export type VerifiedArcadeRun = {
  game: ArcadeGame;
  engineVersion: typeof ARCADE_ENGINE_VERSION;
  seed: string;
  score: number;
  resultFingerprint: string;
  variant: string;
  proof: Record<string, unknown>;
  proofHash: string;
};

export function isArcadeGame(value: unknown): value is ArcadeGame {
  return typeof value === "string" && arcadeGames.includes(value as ArcadeGame);
}
