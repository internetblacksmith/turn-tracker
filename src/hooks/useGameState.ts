import { useState, useEffect } from "react";
import { z } from "zod";
import { DEFAULT_GAME_STATE, STORAGE_KEY } from "@/lib/constants";
import { GameState } from "@/types/game";

// Zod schema for runtime validation
const PlayerSchema = z.object({
  name: z.string().min(1).max(50),
  life: z.number().int().min(0),
});

const GameStateSchema = z.object({
  currentPhaseIndex: z.number().int().min(0).max(4),
  currentSubPhaseIndex: z.number().int().min(0),
  turns: z.number().int().min(1),
  activePlayerIndex: z.union([z.literal(0), z.literal(1)]),
  players: z.array(PlayerSchema).length(2) as unknown as z.ZodType<GameState["players"]>,
}) as z.ZodType<GameState>;

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(DEFAULT_GAME_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validate and parse with Zod schema
        const validated = GameStateSchema.parse(parsed);
        setGameState(validated);
      }
    } catch (error) {
      console.error("Failed to load game state:", error);
      // Fall back to default state on validation error
      setGameState(DEFAULT_GAME_STATE);
    }
    setIsLoaded(true);
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
      } catch (error) {
        console.error("Failed to save game state:", error);
      }
    }
  }, [gameState, isLoaded]);

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState((prev) => {
      const newState = { ...prev, ...updates };
      // Validate the new state
      try {
        GameStateSchema.parse(newState);
      } catch (error) {
        console.error("Invalid game state update:", error);
        return prev; // Reject invalid updates
      }
      return newState;
    });
  };

  const resetGameState = () => {
    setGameState(DEFAULT_GAME_STATE);
  };

  return { gameState, updateGameState, resetGameState, isLoaded };
};
