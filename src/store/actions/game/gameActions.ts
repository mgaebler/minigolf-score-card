import { createContext } from "react";

import { ScoreCardEntry } from "../../models/ScoreCardEntry";
import { PlayerSlot } from "../playerSetup/playerSetupActions";

// set score cards
export const SET_SCORE_CARDS = "game/SET_PLAYERS";

export interface SetScoreCardsAction {
  type: typeof SET_SCORE_CARDS;
  payload: { slots: PlayerSlot[]; numberOfHoles: number };
}

export const setScoreCards = (
  slots: PlayerSlot[],
  numberOfHoles: number
): SetScoreCardsAction => ({
  type: SET_SCORE_CARDS,
  payload: { slots, numberOfHoles }
});

// update score card entries
export const UPDATE_SCORE_CARD_ENTRIES = "game/UPDATE_SCORE_CARD";

interface UpdateScoreCardEntriesAction {
  type: typeof UPDATE_SCORE_CARD_ENTRIES;
  payload: { id: string; entries: ScoreCardEntry[] };
}

export const updateScoreCardEntries = (
  id: string,
  entries: ScoreCardEntry[]
): UpdateScoreCardEntriesAction => ({
  type: UPDATE_SCORE_CARD_ENTRIES,
  payload: { id, entries }
});

// set game finished
export const SET_GAME_FINISHED = "game/SET_GAME_FINISHED";
interface SetGameFinishedAction {
  type: typeof SET_GAME_FINISHED;
}
export const setGameFinished = (): SetGameFinishedAction => ({
  type: SET_GAME_FINISHED
});

// reset game
export const RESET_GAME = "game/RESET_GAME";
interface ResetGameAction {
  type: typeof RESET_GAME;
}
export const resetGame = (): ResetGameAction => ({ type: RESET_GAME });

export type GameAction =
  | ResetGameAction
  | SetGameFinishedAction
  | SetScoreCardsAction
  | UpdateScoreCardEntriesAction;

export const GameContext = createContext<React.Dispatch<GameAction> | null>(
  null
);
