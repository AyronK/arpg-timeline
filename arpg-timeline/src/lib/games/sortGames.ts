import { Game } from "@/lib/cms/games.types";

export type GameSort = "launch" | "az";

export const DEFAULT_GAME_SORT: GameSort = "launch";

export const isGameSort = (value: unknown): value is GameSort =>
    value === "launch" || value === "az";

export const sortGames = (games: Game[], sort: GameSort): Game[] =>
    sort === "az" ? [...games].sort((a, b) => a.name.localeCompare(b.name)) : games;
