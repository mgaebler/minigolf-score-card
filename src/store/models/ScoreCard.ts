import { Player } from "./Player";
import { ScoreCardEntry } from "./ScoreCardEntry";
import uuid from "uuid/v4";

export const generateDefaultEntries = (entryNum = 2) => {
  const genNumbers = [...Array(entryNum).keys()];
  return genNumbers.map(
    (num) => new ScoreCardEntry(uuid(), `#${num + 1}`, 0, 0)
  );
};

export const getTotalScore = (entries: ScoreCardEntry[]): number => {
  const scores = entries.map((data) => data.score);
  const scoresSum = scores.reduce((pre, curr) => (pre || 0) + (curr || 0));
  return scoresSum || 0;
};

export const updateEntries = (
  entries: ScoreCardEntry[],
  updateData: ScoreCardEntry
): ScoreCardEntry[] => {
  return entries.map((entry) =>
    updateData.id === entry.id ? updateData : entry
  );
};

export interface ScoreCard {
  id: string;
  player: Player;
  entries: ScoreCardEntry[];
  totalScore: number;
  complete?: boolean;
  headerImagePath?: string;
}
