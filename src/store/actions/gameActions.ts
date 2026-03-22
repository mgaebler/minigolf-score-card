import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IGame } from "../models/Game";
import { Player } from "../models/Player";
import {
  type ScoreCard,
  generateDefaultEntries,
  getTotalScore,
} from "../models/ScoreCard";
import type { ScoreCardEntry } from "../models/ScoreCardEntry";
import type { PlayerSlot } from "./playerSetupActions";

export const initialGameState: IGame = {
  id: "",
  isFinished: false,
  scoreCards: [],
  startDate: undefined,
  endDate: undefined,
};

const gameSlice = createSlice({
  name: "game",
  initialState: initialGameState,
  reducers: {
    resetGame() {
      return initialGameState;
    },
    setGameFinished(state) {
      state.endDate = new Date();
      state.isFinished = true;
    },
    setScoreCards(
      state,
      action: PayloadAction<{ slots: PlayerSlot[]; numberOfHoles: number }>,
    ) {
      const { slots, numberOfHoles } = action.payload;
      const players = slots.map((slot) => new Player(slot.name, slot.color));
      state.id = crypto.randomUUID();
      state.startDate = new Date();
      state.scoreCards = players.map((player): ScoreCard => {
        const defaultEntries = generateDefaultEntries(numberOfHoles);
        return {
          id: crypto.randomUUID(),
          player,
          entries: defaultEntries,
          totalScore: getTotalScore(defaultEntries),
        };
      });
    },
    updateScoreCardEntries(
      state,
      action: PayloadAction<{ id: string; entries: ScoreCardEntry[] }>,
    ) {
      const entries = action.payload.entries;
      const scores = entries.map((entry) => entry.score);
      const includeNullScores = scores.includes(0);
      const card = state.scoreCards.find((sc) => sc.id === action.payload.id);
      if (card) {
        card.entries = [...entries];
        card.totalScore = getTotalScore(entries);
        card.complete = !includeNullScores;
      }
    },
  },
});

export const {
  resetGame,
  setGameFinished,
  setScoreCards,
  updateScoreCardEntries,
} = gameSlice.actions;
export const gameReducer = gameSlice.reducer;
