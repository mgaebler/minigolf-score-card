import { Player } from "./Player";
import { ScoreCard } from "./ScoreCard";

export class Game {
  players: Player[] = [];
  scoreCards: ScoreCard[] = [];

  constructor(players: Player[] = []) {
    this.setPlayers(players);
    this.setScoreCards();
  }

  setPlayers(players: Player[]): void {
    this.players = players;
  }

  setScoreCards(): void {
    this.scoreCards = this.players.map((player) => new ScoreCard(player));
  }
}
