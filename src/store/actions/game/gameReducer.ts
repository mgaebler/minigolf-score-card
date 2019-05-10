import { IGame } from "../../models/Game";
import { Player } from "../../models/Player";
import {
  ScoreCard,
  generateDefaultEntries,
  getTotalScore
} from "../../models/ScoreCard";
import uuid from "uuid/v1";
import { ScoreCardEntry } from "../../models/ScoreCardEntry";
import { PlayerSlot } from "../playerSetup/playerSetupActions";
import {
  GameAction,
  SET_GAME_FINISHED,
  RESET_GAME,
  SET_SCORE_CARDS,
  UPDATE_SCORE_CARD_ENTRIES
} from "./gameActions";

export const initialGameState: IGame = {
  id: "",
  isFinished: false,
  scoreCards: [],
  startDate: undefined,
  endDate: undefined
};

export const gameReducer = (
  state: IGame = initialGameState,
  action: GameAction
) => {
  switch (action.type) {
    case SET_GAME_FINISHED:
      const endDate = new Date();
      const updatedState = {
        ...state,
        endDate,
        isFinished: true
      };

      return updatedState;

    case RESET_GAME:
      return initialGameState;

    case SET_SCORE_CARDS:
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
      };

    case UPDATE_SCORE_CARD_ENTRIES:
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
      };
    default:
      return state;
  }
};
