import { GameState } from "@/types/game";

export interface SubPhase {
  name: string;
  description: string;
}

export interface Phase {
  name: string;
  shortName: string;
  description: string;
  subPhases?: SubPhase[];
}

export const PHASES: Phase[] = [
  {
    name: "Beginning Phase",
    shortName: "Beginning",
    description: "Prepare for your turn",
    subPhases: [
      { name: "Untap", description: "Untap all your tapped permanents. No spells or abilities." },
      { name: "Upkeep", description: "Triggered abilities that happen 'at the beginning of upkeep' go on the stack." },
      { name: "Draw", description: "Draw a card. (Skip on first turn for the player who goes first.)" },
    ],
  },
  {
    name: "First Main Phase",
    shortName: "Main 1",
    description: "Play lands, cast creatures, sorceries, and other spells.",
  },
  {
    name: "Combat Phase",
    shortName: "Combat",
    description: "Attack with your creatures",
    subPhases: [
      { name: "Begin", description: "Last chance to cast instants or activate abilities before attackers are declared." },
      { name: "Attackers", description: "Declare which creatures attack and who/what they attack." },
      { name: "Blockers", description: "Defending player declares which creatures block attackers." },
      { name: "Damage", description: "Combat damage is dealt simultaneously. First strike damage is dealt first." },
      { name: "End", description: "Last chance to cast spells before combat ends." },
    ],
  },
  {
    name: "Second Main Phase",
    shortName: "Main 2",
    description: "Play lands (if you haven't), cast more spells after combat.",
  },
  {
    name: "Ending Phase",
    shortName: "End",
    description: "Wrap up your turn",
    subPhases: [
      { name: "End Step", description: "'At end of turn' abilities trigger. Last chance to act before cleanup." },
      { name: "Cleanup", description: "Discard to hand size (7). Damage wears off. No spells unless triggered." },
    ],
  },
];

export const LIFE_TOTAL_PRESETS = [20, 25, 30, 40] as const;

export const DEFAULT_GAME_STATE: GameState = {
  currentPhaseIndex: 0,
  currentSubPhaseIndex: 0,
  turns: 1,
  players: [
    { name: "Player 1", life: 20 },
    { name: "Player 2", life: 20 },
  ],
  activePlayerIndex: 0,
} as const;

export const STORAGE_KEY = "mtg-turn-tracker-game-state";
