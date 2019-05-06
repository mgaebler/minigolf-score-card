import { Player } from "./Player";
import { ScoreCardEntry } from "./ScoreCardEntry";

export class ScoreCard {
  player: Player;
  headerImagePath: string;
  entries: ScoreCardEntry[];

  constructor(
    player?: Player,
    headerImagePath?: string,
    entries?: ScoreCardEntry[]
  ) {
    this.player = player || new Player("demo");
    this.headerImagePath = headerImagePath || "";
    this.entries = entries || this.generateDefaultData();
  }

  public getTotalScore() {
    const scores = this.entries.map((data) => data.score);
    const scoresSum = scores.reduce((pre, curr) => (pre || 0) + (curr || 0));
    return scoresSum;
  }

  generateDefaultData() {
    const genNumbers = [...Array(18).keys()];
    return genNumbers.map(
      (num, key) => new ScoreCardEntry(String(num), `#${num + 1}`, 0, key)
    );
  }

  updateEntries(updateData: ScoreCardEntry) {
    this.entries = this.entries.map((entry) =>
      updateData.id === entry.id ? updateData : entry
    );
    return this.entries;
  }
}
