import { IGame } from "../models/Game";
import { Player } from "../models/Player";
import {
  ScoreCard,
  generateDefaultEntries,
  getTotalScore
} from "../models/ScoreCard";
import uuid from "uuid/v1";
import { ScoreCardEntry } from "../models/ScoreCardEntry";
import { PlayerSlot } from "./playerSetupActions";
import { createContext } from "react";
import {
  createStandardAction,
  createReducer,
  ActionType
} from "typesafe-actions";

export const setScoreCards = createStandardAction("game/SET_SCORE_CARDS")<{
  slots: PlayerSlot[];
  numberOfHoles: number;
}>();

export const updateScoreCardEntries = createStandardAction(
  "game/UPDATE_SCORE_CARD"
)<{ id: string; entries: ScoreCardEntry[] }>();

export const setGameFinished = createStandardAction("game/SET_GAME_FINISHED")();

export const resetGame = createStandardAction("game/RESET_GAME")();

const actions = {
  updateScoreCardEntries,
  setGameFinished,
  resetGame,
  setScoreCards
};

type Action = ActionType<typeof actions>;

export const GameContext = createContext<React.Dispatch<Action> | null>(null);

export const initialGameState: IGame = {
  id: "",
  isFinished: false,
  scoreCards: [],
  startDate: undefined,
  endDate: undefined
};

// prettier-ignore
export const gameReducer = createReducer<IGame, Action>(initialGameState)
  .handleAction(actions.resetGame,() => initialGameState)
  .handleAction(actions.setGameFinished,(state) => {
    const endDate = new Date();
    return  {
      ...state,
      endDate,
      isFinished: true
    };})
  .handleAction(actions.setScoreCards,(state, action) => {
    const { slots, numberOfHoles } = action.payload;
    const players = slots.map(
      (slot: PlayerSlot) => new Player(slot.name, slot.color)
    );
    return {
      ...state,
      id: uuid(),
      startDate: new Date(),
      scoreCards: players.map(
        (player: Player): ScoreCard => {
          const defaultEntries = generateDefaultEntries(numberOfHoles);
          return {
            id: uuid(),
            player,
            entries: defaultEntries,
            totalScore: getTotalScore(defaultEntries)
          };
        }
      )
    };})
  .handleAction(actions.updateScoreCardEntries,(state, action) => {
    const entries: ScoreCardEntry[] = action.payload.entries;
    const scores = entries.map((entry) => entry.score);
    const includeNullScores = scores.includes(0);
    return {
      ...state,
      scoreCards: state.scoreCards.map<ScoreCard>(
        (scoreCard): ScoreCard =>
          scoreCard.id === action.payload.id
            ? {
                ...scoreCard,
                entries: [...entries],
                totalScore: getTotalScore(action.payload.entries),
                complete: !includeNullScores
              }
            : scoreCard
      )
    };});
