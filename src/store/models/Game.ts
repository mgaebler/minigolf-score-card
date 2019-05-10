import { ScoreCard } from "./ScoreCard";

export interface IGame {
  scoreCards: ScoreCard[];
  id?: string;
  isFinished?: boolean;
  startDate?: Date;
  endDate?: Date;
}

export const gameIsComplete = (game: IGame): boolean =>
  game.scoreCards.every((card: ScoreCard) => card.complete || false);
