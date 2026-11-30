import { DEFAULT_GAME_SORT, GameSort, isGameSort } from "@/lib/games/sortGames";

const GAME_SORT_KEY = "arpg-timeline-game-sort";

export const getStoredGameSort = (): GameSort => {
    if (typeof window === "undefined") return DEFAULT_GAME_SORT;
    try {
        const value = localStorage.getItem(GAME_SORT_KEY);
        return isGameSort(value) ? value : DEFAULT_GAME_SORT;
    } catch {
        return DEFAULT_GAME_SORT;
    }
};

export const setStoredGameSort = (sort: GameSort): void => {
    if (typeof window === "undefined") return;
    try {
        if (sort === DEFAULT_GAME_SORT) localStorage.removeItem(GAME_SORT_KEY);
        else localStorage.setItem(GAME_SORT_KEY, sort);
    } catch {
        // Silently fail if storage is not available
    }
};
